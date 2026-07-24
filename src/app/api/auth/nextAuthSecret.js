/**
 * Stable dev fallback so JWT cookies encrypt/decrypt the same on every `npm run dev`
 * when `NEXTAUTH_SECRET` is missing or empty in `.env`.
 * If you still see JWT_SESSION_ERROR after changing this value, clear cookies for localhost once.
 */
export const DEV_NEXTAUTH_SECRET_FALLBACK =
  "bug-zapper-dev-nextauth-secret-min-32-chars-required";

export function resolveNextAuthSecret() {
  const fromEnv = process.env.NEXTAUTH_SECRET?.trim();
  if (fromEnv) return fromEnv;
  if (process.env.NODE_ENV === "production") {
    console.warn(
      "[next-auth] NEXTAUTH_SECRET is unset. Set it in production. Using dev fallback (insecure)."
    );
  }
  return DEV_NEXTAUTH_SECRET_FALLBACK;
}

/** Dev-only session cookie name — must match `[...nextauth]/route.js` and `middleware.js`. */
export const DEV_SESSION_TOKEN_COOKIE_NAME = "next-auth.session-token.bugzapper-dev";

/** Names NextAuth may use for the JWT session cookie (middleware must check all). */
export const NEXTAUTH_SESSION_COOKIE_NAMES = [
  DEV_SESSION_TOKEN_COOKIE_NAME,
  "next-auth.session-token",
  "__Secure-next-auth.session-token",
];

export function getSessionCookieValue(request) {
  for (const name of NEXTAUTH_SESSION_COOKIE_NAMES) {
    const v = request.cookies.get(name)?.value;
    if (v) return v;
  }
  return undefined;
}
