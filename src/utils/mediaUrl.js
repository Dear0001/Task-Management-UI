/**
 * Resolve stored object keys (or full URLs) to a browser-accessible URL.
 *
 * Prefer routing through the backend file view endpoint:
 *   GET {NEXT_PUBLIC_API_URL}files/view/{fileName}
 *
 * This works even when the MinIO bucket is not publicly readable.
 */
export function mediaUrl(keyOrUrl) {
  if (keyOrUrl == null || keyOrUrl === "") return "";

  const s = String(keyOrUrl).trim();
  if (s.startsWith("http://") || s.startsWith("https://")) return s;

  const fileName = s.replace(/^\//, "");

  // 1) Backend view endpoint (recommended)
  const apiBase =
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.backend_url ||
    "http://localhost:8080/api/v1/";

  const api = apiBase.endsWith("/") ? apiBase.slice(0, -1) : apiBase; // trim trailing slash
  const viewBase = `${api}/files/view/`;

  // 2) Optional public base (kept as fallback)
  const publicBase =
    process.env.NEXT_PUBLIC_MEDIA_BASE_URL || "http://localhost:9000/images/";
  const publicUrl = publicBase.endsWith("/") ? publicBase : `${publicBase}/`;

  // If backend view is used, it should always work; if someone misconfigured API_URL,
  // the fallback keeps the app usable locally.
  try {
    return `${viewBase}${fileName}`;
  } catch {
    return `${publicUrl}${fileName}`;
  }
}
