"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { getOfficialRepositoryUrl, isOfficialRepositoryConfigured } from "@/config/github.config";
import {
  clearLatestReleaseCache,
  fetchLatestStableRelease,
  GitHubRelease,
  GitHubReleaseError,
  ReleasePlatform,
} from "@/lib/github/releases";

type ReleaseState =
  | { status: "loading" }
  | { status: "ready"; release: GitHubRelease }
  | { status: "empty" }
  | { status: "error"; message: string };

const PLATFORM_ORDER: ReleasePlatform[] = ["Windows", "macOS", "Linux"];

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} kB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MiB`;
}

function describeError(error: unknown): string {
  if (!(error instanceof GitHubReleaseError)) {
    return "Si è verificato un errore inatteso durante il caricamento delle release.";
  }
  if (error.kind === "rate-limit") {
    const retryMessage = error.retryAt
      ? ` Riprova dopo le ${error.retryAt.toLocaleTimeString("it-IT", {
          hour: "2-digit",
          minute: "2-digit",
        })}.`
      : " Riprova più tardi.";
    return `GitHub ha temporaneamente limitato le richieste.${retryMessage}`;
  }
  if (error.kind === "timeout") {
    return "GitHub non ha risposto entro il tempo previsto. Controlla la connessione e riprova.";
  }
  return "Non è stato possibile recuperare le informazioni della release da GitHub. Riprova più tardi.";
}

export function ReleaseDownloads() {
  const [state, setState] = useState<ReleaseState>({ status: "loading" });
  const repositoryUrl = getOfficialRepositoryUrl();

  const loadRelease = useCallback(async () => {
    if (!isOfficialRepositoryConfigured()) {
      setState({ status: "empty" });
      return;
    }

    setState({ status: "loading" });
    try {
      const release = await fetchLatestStableRelease();
      setState(release ? { status: "ready", release } : { status: "empty" });
    } catch (error) {
      setState({ status: "error", message: describeError(error) });
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchLatestStableRelease()
      .then((release) => {
        if (active) {
          setState(release ? { status: "ready", release } : { status: "empty" });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setState({ status: "error", message: describeError(error) });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (!isOfficialRepositoryConfigured()) {
    return (
      <div className="rounded-xl border border-border-subtle bg-white p-6 md:p-8 space-y-3">
        <h2 className="text-heading-2 font-bold text-content-primary">
          Release ufficiali
        </h2>
        <p className="text-body-md text-content-secondary leading-relaxed">
          Il repository pubblico ufficiale non è ancora configurato. Questa pagina
          mostrerà versioni, pacchetti e verifiche soltanto dopo la pubblicazione
          di una release stabile.
        </p>
      </div>
    );
  }

  if (state.status === "loading") {
    return (
      <p className="rounded-lg border border-border-subtle bg-white p-6 text-body-md text-content-secondary" role="status">
        Caricamento delle release ufficiali…
      </p>
    );
  }

  if (state.status === "error") {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 space-y-3" role="alert">
        <p className="text-body-md text-amber-950">{state.message}</p>
        <button
          type="button"
          onClick={() => {
            clearLatestReleaseCache();
            void loadRelease();
          }}
          className="rounded-md border border-amber-400 px-4 py-2 text-body-sm font-semibold text-amber-950 hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
        >
          Riprova
        </button>
      </div>
    );
  }

  if (state.status === "empty") {
    return (
      <div className="rounded-xl border border-border-subtle bg-white p-6 md:p-8 space-y-3">
        <h2 className="text-heading-2 font-bold text-content-primary">
          Nessuna release stabile disponibile
        </h2>
        <p className="text-body-md text-content-secondary leading-relaxed">
          Non risultano ancora release stabili pubblicate. I collegamenti ai
          pacchetti compariranno qui quando saranno disponibili.
        </p>
        {repositoryUrl && (
          <a
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex font-semibold text-brand-700 hover:underline"
          >
            Repository GitHub ufficiale
          </a>
        )}
      </div>
    );
  }

  const platforms = PLATFORM_ORDER.map((platform) => ({
    platform,
    assets: state.release.assets.filter((asset) => asset.platform === platform),
  })).filter(({ assets }) => assets.length > 0);

  return (
    <section aria-labelledby="release-heading" className="space-y-6">
      <div className="flex flex-col gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="release-heading" className="text-heading-2 font-bold text-content-primary">
            Release {state.release.name || state.release.tagName}
          </h2>
          <p className="mt-1 text-body-sm text-content-secondary">
            Pubblicata il{" "}
            {new Intl.DateTimeFormat("it-IT", { dateStyle: "long" }).format(
              new Date(state.release.publishedAt)
            )}
          </p>
        </div>
        <a
          href={state.release.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-body-sm font-semibold text-brand-700 hover:underline"
        >
          Note di rilascio su GitHub
        </a>
      </div>

      {platforms.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {platforms.map(({ platform, assets }) => (
            <article
              key={platform}
              className="flex flex-col rounded-xl border border-border-subtle bg-white p-6 shadow-sm"
            >
              <h3 className="text-heading-3 font-bold text-content-primary">{platform}</h3>
              <ul className="mt-4 flex-1 space-y-4">
                {assets.map((asset) => (
                  <li key={asset.name} className="border-t border-border-subtle pt-4 first:border-0 first:pt-0">
                    <p className="break-all font-mono text-body-sm text-content-primary">
                      {asset.name}
                    </p>
                    <dl className="mt-2 space-y-1 text-body-sm text-content-secondary">
                      <div className="flex justify-between gap-3">
                        <dt>Dimensione</dt>
                        <dd className="text-right">{formatFileSize(asset.sizeBytes)}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt>Architettura</dt>
                        <dd className="text-right">{asset.architecture || "Non specificata"}</dd>
                      </div>
                    </dl>
                    <p className="mt-2 text-body-sm text-content-secondary">
                      SHA-256:{" "}
                      {asset.digest ? (
                        <code className="break-all font-mono text-content-primary">
                          {asset.digest}
                        </code>
                      ) : (
                        <span>non pubblicato</span>
                      )}
                    </p>
                    <a
                      href={asset.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-brand-600 px-4 py-2 text-body-md font-semibold text-white hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
                    >
                      Scarica per {platform}
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-body-md text-amber-950">
          La release è pubblicata, ma non contiene pacchetti con un formato e un
          sistema operativo riconosciuti dal sito. Consulta le note di rilascio.
        </p>
      )}

      <p className="text-body-sm text-content-muted">
        Sono mostrati solo gli asset pubblicati nella release stabile corrente.
        Verifica checksum e requisiti prima dell'installazione.
      </p>
      <p className="text-body-sm text-content-muted">
        Per le procedure di installazione consulta le{" "}
        <Link href="/assistenza/guide" className="font-semibold text-brand-700 hover:underline">
          guide per sistema operativo
        </Link>
        .
      </p>
    </section>
  );
}
