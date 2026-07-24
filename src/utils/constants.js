import { getApiBaseUrl } from "@/lib/api-config";

function resolveBaseUrlFallback() {
  const raw =
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.NExT_APIURL ||
    process.env.BACKEND_URL ||
    process.env.backend_url ||
    "";
  if (!raw) return "";
  return raw.endsWith("/") ? raw : `${raw}/`;
}

/** Resolved API root (trailing slash). See getApiBaseUrl() / .env. */
export const baseURL = (() => {
  try {
    return getApiBaseUrl();
  } catch {
    return resolveBaseUrlFallback();
  }
})();

export const nextURL = process.env.NEXTAUTH_URL;