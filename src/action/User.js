'use server'

import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getUserById } from "@/service/User.service";
import { getServerSession } from "next-auth";
import { revalidateTag } from "next/cache";

export const User = async () => {
    let session = null;
    try {
        session = await getServerSession(authOptions);
    } catch {
        session = null;
    }
    if (!session?.user) {
        return null;
    }
    const dataUserID =
        session?.user?.payload?.userId === undefined
            ? session?.user?.id
            : session?.user?.payload?.userId;
    if (dataUserID == null || dataUserID === "undefined") {
        return null;
    }
    const response = await getUserById(dataUserID);
    revalidateTag("user");
    return response;
};