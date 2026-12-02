import {
  GITHUB_REPOSITORY,
  isOfficialRepositoryConfigured,
} from "@/config/github.config";

export type ReleasePlatform = "Windows" | "macOS" | "Linux";

export interface GitHubReleaseAsset {
  name: string;
  downloadUrl: string;
  sizeBytes: number;
  digest: string | null;
  platform: ReleasePlatform;
  architecture: string | null;
}

export interface GitHubRelease {
  tagName: string;
  name: string | null;
  publishedAt: string;
  htmlUrl: string;
  assets: GitHubReleaseAsset[];
}

type ReleaseErrorKind = "rate-limit" | "timeout" | "http" | "invalid-response";

export class GitHubReleaseError extends Error {
  constructor(
    public readonly kind: ReleaseErrorKind,
    message: string,
    public readonly retryAt?: Date
  ) {
    super(message);
    this.name = "GitHubReleaseError";
  }
}

const API_TIMEOUT_MS = 8_000;
const CACHE_DURATION_MS = 5 * 60 * 1_000;

let cachedRelease:
  | { expiresAt: number; release: GitHubRelease | null }
  | undefined;
let requestInFlight: Promise<GitHubRelease | null> | undefined;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isSafeGitHubUrl(value: unknown, pathPrefix: string): value is string {
  if (typeof value !== "string") {
    return false;
  }

  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      url.hostname === "github.com" &&
      url.pathname.startsWith(pathPrefix)
    );
  } catch {
    return false;
  }
}

function identifyPlatform(name: string): ReleasePlatform | null {
  const fileName = name.toLowerCase();
  const isMacDiskImage = /\.dmg$/.test(fileName);
  if (
    !fileName.startsWith("labgale") ||
    /(^|[-_.])(offline|internal|debug|source|symbols|checksum|sha256|nightly|dev[0-9]*|alpha[0-9]*|preview[0-9]*|beta[0-9]*|rc[0-9]*)([-_.]|$)/.test(fileName) ||
    (!isMacDiskImage && /(^|[-_.])labels([-_.]|$)/.test(fileName))
  ) {
    return null;
  }

  if (/setup.*\.exe$/.test(fileName)) {
    return "Windows";
  }
  if (/\.(dmg|pkg)$/.test(fileName)) {
    return "macOS";
  }
  if (
    /\.(appimage|deb|rpm)$/.test(fileName) ||
    (/\.(tar\.gz|tar\.xz|tgz)$/.test(fileName) && /linux/.test(fileName))
  ) {
    return "Linux";
  }
  if (/\.(zip|tar\.gz|tar\.xz|tgz)$/.test(fileName)) {
    if (/(^|[-_.])(windows|win32|win64)([-_.]|$)/.test(fileName)) {
      return "Windows";
    }
    if (/(^|[-_.])(macos|mac|osx|darwin)([-_.]|$)/.test(fileName)) {
      return "macOS";
    }
    if (/(^|[-_.])linux([-_.]|$)/.test(fileName)) {
      return "Linux";
    }
  }

  return null;
}

function identifyArchitecture(name: string): string | null {
  const fileName = name.toLowerCase();
  if (/(^|[-_.])(universal|universal2)([-_.]|$)/.test(fileName)) {
    return "Universal";
  }
  if (/(^|[-_.])(arm64|aarch64)([-_.]|$)/.test(fileName)) {
    return "ARM64";
  }
  if (/(^|[-_.])(x64|x86_64|amd64)([-_.]|$)/.test(fileName)) {
    return "x86_64";
  }
  if (/(^|[-_.])(x86|i386|i686)([-_.]|$)/.test(fileName)) {
    return "x86";
  }
  return null;
}

function parseAsset(value: unknown, releasePath: string): GitHubReleaseAsset | null {
  if (!isRecord(value) || typeof value.name !== "string") {
    return null;
  }

  const name = value.name;
  const platform = identifyPlatform(name);
  if (!platform || !isSafeGitHubUrl(value.browser_download_url, releasePath)) {
    return null;
  }

  if (
    typeof value.size !== "number" ||
    !Number.isInteger(value.size) ||
    value.size < 0
  ) {
    return null;
  }

  const digest =
    typeof value.digest === "string" && /^sha256:[a-f0-9]{64}$/i.test(value.digest)
      ? value.digest.slice("sha256:".length).toLowerCase()
      : null;

  return {
    name,
    downloadUrl: value.browser_download_url,
    sizeBytes: value.size,
    digest,
    platform,
    architecture: identifyArchitecture(name),
  };
}

function parseRelease(value: unknown): GitHubRelease {
  const repositoryPath = `/${GITHUB_REPOSITORY.owner}/${GITHUB_REPOSITORY.name}`;
  if (
    !isRecord(value) ||
    typeof value.tag_name !== "string" ||
    typeof value.published_at !== "string" ||
    Number.isNaN(Date.parse(value.published_at)) ||
    !isSafeGitHubUrl(value.html_url, `${repositoryPath}/releases/`) ||
    !Array.isArray(value.assets)
  ) {
    throw new GitHubReleaseError(
      "invalid-response",
      "La risposta di GitHub non contiene una release valida."
    );
  }

  return {
    tagName: value.tag_name,
    name: typeof value.name === "string" ? value.name : null,
    publishedAt: value.published_at,
    htmlUrl: value.html_url,
    assets: value.assets
      .map((asset) => parseAsset(asset, `${repositoryPath}/releases/download/`))
      .filter((asset): asset is GitHubReleaseAsset => asset !== null),
  };
}

function getRetryAt(response: Response): Date | undefined {
  const retryAfter = response.headers.get("Retry-After");
  if (retryAfter) {
    const seconds = Number(retryAfter);
    if (Number.isFinite(seconds)) {
      return new Date(Date.now() + seconds * 1_000);
    }

    const retryDate = new Date(retryAfter);
    if (!Number.isNaN(retryDate.getTime())) {
      return retryDate;
    }
  }

  const reset = response.headers.get("X-RateLimit-Reset");
  if (reset && Number.isFinite(Number(reset))) {
    return new Date(Number(reset) * 1_000);
  }

  return undefined;
}

async function requestLatestRelease(): Promise<GitHubRelease | null> {
  const apiUrl = `https://api.github.com/repos/${GITHUB_REPOSITORY.owner}/${GITHUB_REPOSITORY.name}/releases/latest`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

  try {
    const response = await fetch(apiUrl, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2026-03-10",
      },
      signal: controller.signal,
      cache: "no-store",
    });

    if (response.status === 404) {
      return null;
    }

    if (
      response.status === 403 ||
      response.status === 429 ||
      response.headers.get("X-RateLimit-Remaining") === "0"
    ) {
      throw new GitHubReleaseError(
        "rate-limit",
        "GitHub ha temporaneamente limitato le richieste.",
        getRetryAt(response)
      );
    }

    if (!response.ok) {
      throw new GitHubReleaseError(
        "http",
        `GitHub ha risposto con stato HTTP ${response.status}.`
      );
    }

    return parseRelease(await response.json());
  } catch (error) {
    if (error instanceof GitHubReleaseError) {
      throw error;
    }
    if (controller.signal.aborted) {
      throw new GitHubReleaseError(
        "timeout",
        "La richiesta a GitHub ha superato il tempo massimo."
      );
    }
    throw new GitHubReleaseError(
      "http",
      "Impossibile raggiungere il servizio delle release di GitHub."
    );
  } finally {
    clearTimeout(timeout);
  }
}

export function fetchLatestStableRelease(): Promise<GitHubRelease | null> {
  if (!isOfficialRepositoryConfigured()) {
    return Promise.resolve(null);
  }

  if (cachedRelease && cachedRelease.expiresAt > Date.now()) {
    return Promise.resolve(cachedRelease.release);
  }

  if (!requestInFlight) {
    requestInFlight = requestLatestRelease()
      .then((release) => {
        cachedRelease = {
          expiresAt: Date.now() + CACHE_DURATION_MS,
          release,
        };
        return release;
      })
      .finally(() => {
        requestInFlight = undefined;
      });
  }

  return requestInFlight;
}

export function clearLatestReleaseCache(): void {
  cachedRelease = undefined;
}
