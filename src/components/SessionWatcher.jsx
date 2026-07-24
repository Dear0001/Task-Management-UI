"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

/**
 * Watches the NextAuth session for a failed token refresh (e.g. the refresh
 * token expired, or the user no longer exists on the backend) and clears the
 * stale session cookie instead of letting the app keep making doomed requests.
 */
export default function SessionWatcher() {
    const { data: session } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (session?.error === "RefreshAccessTokenError") {
            signOut({ redirect: false }).then(() => router.push("/auth/login"));
        }
    }, [session, router]);

    return null;
}
