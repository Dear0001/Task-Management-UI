import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export const requestHeader = async () => {
  const getToken = await getServerSession(authOptions);
  const token = await getToken.user?.token;
  const header = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
  return header;
};