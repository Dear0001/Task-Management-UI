import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { loginService, loginWithGoogle } from "@/service/authService";
import {
    resolveNextAuthSecret,
    DEV_SESSION_TOKEN_COOKIE_NAME,
} from "@/app/api/auth/nextAuthSecret";
import { refreshAccessToken, ACCESS_TOKEN_LIFETIME_MS } from "@/app/api/auth/refreshAccessToken";

/** Dev-only cookie names avoid decrypting stale `next-auth.session-token` from an old secret. */
const devAuthCookies =
    process.env.NODE_ENV === "development"
        ? {
              cookies: {
                  sessionToken: {
                      name: DEV_SESSION_TOKEN_COOKIE_NAME,
                      options: {
                          httpOnly: true,
                          sameSite: "lax",
                          path: "/",
                          secure: false,
                      },
                  },
              },
          }
        : {};

export const authOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            authorization: {
                url: "https://accounts.google.com/o/oauth2/v2/auth",
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code",
                    scope: "openid email profile",
                },
            },
            async profile(profile) {
                const { email, name, picture, given_name, family_name } = profile;
                const trimmed = (name || "").trim();
                const parts = trimmed.split(/\s+/).filter(Boolean);
                const firstName =
                    (given_name && String(given_name).trim()) ||
                    parts[0] ||
                    "User";
                const lastName =
                    (family_name && String(family_name).trim()) ||
                    (parts.length > 1 ? parts.slice(1).join(" ") : firstName);

                const response = await loginWithGoogle({
                    email,
                    firstName,
                    lastName,
                });

                const ok =
                    response &&
                    response.success !== false &&
                    response.token &&
                    response.payload?.userId != null;
                const codeOk = response?.code === 201 || response?.code === "201";

                if (ok || codeOk) {
                    return {
                        id: response.payload.userId,
                        name: name || `${firstName} ${lastName}`.trim(),
                        email: email || response.payload?.email,
                        image: picture,
                        token: response.token,
                        refreshToken: response.refreshToken,
                        payload: response.payload,
                    };
                }

                console.log("Google auth API response:", response);
                throw new Error(
                    response?.message ||
                        response?.detail ||
                        "Could not sign in with Google. Try email login or register first."
                );
            },
        }),
        //lohin by email and password
        CredentialsProvider({
            async authorize(userInfo) {

                const newUserInfo = {
                    email: userInfo.email,
                    password: userInfo.password,
                };
                const login = await loginService(newUserInfo);
                console.log("Login Data :", login)
                return login;
            },

        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                // Fresh sign-in: user carries { token, refreshToken, payload, ... }.
                return {
                    ...token,
                    ...user,
                    accessTokenExpires: Date.now() + ACCESS_TOKEN_LIFETIME_MS,
                };
            }

            if (Date.now() < (token.accessTokenExpires ?? 0)) {
                return token;
            }

            return refreshAccessToken(token);
        },
        async session({ session, token }) {
            session.user = token;
            session.error = token.error;
            return session;
        },
        async redirect({ url, baseUrl }) {
            if (url.startsWith(baseUrl)) return url;
            if (url.startsWith("/")) return `${baseUrl}${url}`;
            return `${baseUrl}/newfeed`;
        },
    },
    secret: resolveNextAuthSecret(),
    trustHost: true,
    pages: {
        signIn: "/auth/login",
    },
    ...devAuthCookies,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
