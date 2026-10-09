// Pi builds are installed alongside the official app and never follow its update feed.
export function isPiDesktopVersion(version: string): boolean {
  return /-pi\.\d+(?:\.\d+)*$/.test(version);
}
