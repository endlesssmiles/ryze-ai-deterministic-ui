import { Version } from "@/types/plan";

let versions: Version[] = [];

export function addVersion(version: Version): void {
  versions.push(version);
}

export function getVersions(): Version[] {
  return [...versions];
}

export function getVersion(id: string): Version | undefined {
  return versions.find((v) => v.id === id);
}

export function clearVersions(): void {
  versions = [];
}
