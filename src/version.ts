export interface BuildMetadata {
  readonly appName: string;
  readonly developer: string;
  readonly contactEmail: string;
  readonly repository: string;
  readonly version: string;
  readonly buildNumber: number;
  readonly builtAt: string;
  readonly gitSha: string;
}

export const BUILD_META: BuildMetadata = {
  appName: "Cloud Hopper (קופצני העננים)",
  developer: "MoreLogix",
  contactEmail: "morelogix1@gmail.com",
  repository: "https://github.com/MoreLogix/CloudHopper",
  version: typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "0.1.0",
  buildNumber: typeof __BUILD_NUMBER__ !== "undefined" ? __BUILD_NUMBER__ : 1,
  builtAt: typeof __BUILD_TIMESTAMP__ !== "undefined" ? __BUILD_TIMESTAMP__ : "",
  gitSha: typeof __GIT_SHA__ !== "undefined" ? __GIT_SHA__ : "local",
};

export function formatBuildBadge(meta: BuildMetadata = BUILD_META): string {
  return `${meta.appName} · ${meta.developer} · v${meta.version} · Build #${meta.buildNumber} (${meta.gitSha})`;
}
