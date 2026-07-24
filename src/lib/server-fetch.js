"use server";

import { getToken } from "@/app/api/auth/GetToken";
import { getApiBaseUrl } from "@/lib/api-config";
import { redirect } from "next/navigation";

/**
 * Server Actions: authorized fetch with shared URL + header handling.
 * Pass relative paths like "project/getProjectById/1" (no leading slash required).
 */
export async function serverAuthorizedFetch(path, init = {}) {
  const headers = { ...(init.headers || {}) };
  const auth = await getToken();
  Object.assign(headers, auth);
  const base = getApiBaseUrl();
  const rel = path.replace(/^\//, "");
  const url = `${base}${rel}`;
  const res = await fetch(url, { ...init, headers });

  if (res.status === 401) {
    // Invalid/expired JWT => force user to renew credentials.
    redirect("/auth/login");
  }

  return res;
}
