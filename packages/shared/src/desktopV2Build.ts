// Local Orchestrator V2 packages use a prerelease suffix to opt into an isolated desktop identity.
export function isV2DesktopVersion(version: string): boolean {
  return /-v2\.\d+(?:\.\d+)*$/.test(version);
}
