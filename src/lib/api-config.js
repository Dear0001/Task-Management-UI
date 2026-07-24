/**
 * Single place for API base URL resolution (Queue 6).
 * - NEXT_PUBLIC_API_URL: required for browser/client bundles.
 * - backend_url / BACKEND_URL: same value, works in Server Actions and Node (not exposed to client).
 */
export function getApiBaseUrl() {
  const raw =
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.NExT_APIURL ||
    process.env.BACKEND_URL ||
    process.env.backend_url;
  if (!raw) {
    throw new Error(
      "Missing API base URL: set NEXT_PUBLIC_API_URL (browser + server) or backend_url / BACKEND_URL in .env"
    );
  }
  return raw.endsWith("/") ? raw : `${raw}/`;
}
