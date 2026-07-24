/**
 * Avoids `JSON.parse` on empty/non-JSON bodies (common on 401/204 or proxy errors).
 */
export async function parseJsonResponse(res) {
  if (!res) return null;
  const text = await res.text();
  if (!text || !String(text).trim()) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
