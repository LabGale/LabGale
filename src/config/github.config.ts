export const GITHUB_REPOSITORY = {
  owner: "LabGale",
  name: "",
} as const;

export function isOfficialRepositoryConfigured(): boolean {
  return GITHUB_REPOSITORY.name.trim().length > 0;
}

export function getOfficialRepositoryUrl(): string | null {
  if (!isOfficialRepositoryConfigured()) {
    return null;
  }

  return `https://github.com/${GITHUB_REPOSITORY.owner}/${GITHUB_REPOSITORY.name}`;
}
