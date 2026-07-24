import { baseURL } from "@/utils/constants";

const ACCESS_TOKEN_LIFETIME_MS = 5 * 60 * 1000; // keep in sync with backend JwtService.ACCESS_TOKEN_VALIDITY

/**
 * Exchanges the current refresh token for a new access+refresh pair (rotation).
 * Returns the updated NextAuth token, or the token with `error` set so the
 * caller (SessionWatcher) can sign the user out.
 */
export async function refreshAccessToken(token) {
    try {
        const res = await fetch(`${baseURL}auths/refresh`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refreshToken: token.refreshToken }),
        });

        if (!res.ok) {
            throw new Error(`Refresh failed with status ${res.status}`);
        }

        const data = await res.json();

        return {
            ...token,
            token: data.token,
            refreshToken: data.refreshToken,
            accessTokenExpires: Date.now() + ACCESS_TOKEN_LIFETIME_MS,
            error: undefined,
        };
    } catch (error) {
        console.error("Failed to refresh access token:", error);
        return { ...token, error: "RefreshAccessTokenError" };
    }
}

export { ACCESS_TOKEN_LIFETIME_MS };
