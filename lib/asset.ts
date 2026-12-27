/**
 * Address of a file in public/ that is used as it is (logos, videos). With NEXT_PUBLIC_ASSET_ORIGIN set it comes
 * from there instead of this host, like the scripts and the pictures (docs/TRAFFIC.md).
 */
const ORIGIN = (process.env.NEXT_PUBLIC_ASSET_ORIGIN ?? "").replace(/\/$/, "");

export const asset = (path: string) => (path.startsWith("/") ? ORIGIN + path : path);
