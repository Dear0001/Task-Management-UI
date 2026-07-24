'use server'
import { getServerSession } from "next-auth";
import { authOptions as nextAuthOptions } from "@/app/api/auth/[...nextauth]/route";

export const getToken = async () => {
    let session = null;
    try {
        session = await getServerSession(nextAuthOptions);
    } catch {
        session = null;
    }
    const token = session?.user?.token;
    const headers = { "Content-Type": "application/json" };
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }
    return headers;
}; 