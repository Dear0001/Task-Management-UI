/**
 * Safely parse fetch Response body as JSON (avoids "Unexpected end of JSON input").
 */
export async function parseApiResponse(res) {
  const text = await res.text();
  if (!text || !text.trim()) {
    return {
      code: res.status,
      message: res.ok
        ? "Empty response from server"
        : `Request failed (${res.status})`,
    };
  }
  try {
    return JSON.parse(text);
  } catch {
    return {
      code: res.status,
      message: text.slice(0, 200),
    };
  }
}
