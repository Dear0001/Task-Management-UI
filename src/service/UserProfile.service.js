"use server";
import { getToken } from "@/app/api/auth/GetToken";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { baseURL } from "@/utils/constants";
import { getServerSession } from "next-auth/next";

export const getAllRateFeedbackOfUser = async () => {
  try {
    const header = await getToken();
    const session = await getServerSession(authOptions);
    const userId = session?.user?.payload?.userId;
    const res = await fetch(
      `${baseURL}rateFeedback/getAllRateFeedbackOfUser/${userId}`,
      {
        headers: header,
        cache : 'no-store'
      }
    );
    if (!res.ok) {
      throw new Error("Failed to fetch rate data");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching rate data:", error);
    return null;
  }
};
export const getAllRateFeedbackOfUserByUserId = async (userId) => {
    const header = await getToken();
    const res = await fetch(
      `${baseURL}rateFeedback/getAllRateFeedbackOfUser/${userId}`,
      {
        headers: header,
        cache : 'no-store'
      }
    ); 
    const data = await res.json();
    return data;
};

export const getAllRateFeedbackOfCompanyToUser = async () => {
  try {
    const header = await getToken();
    const session = await getServerSession(authOptions);
    const userId = session?.user?.payload?.userId;
    const res = await fetch(
      `${baseURL}rateFeedback/getAllRateFeedbackOfCompanyToUser/${userId}`,
      {
        headers: header,
        cache: 'no-store'
      }
    );
    if (!res.ok) {
      throw new Error("Failed to fetch feedback data");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching feedback data:", error);
    return null;
  }
};

export const getAllRateFeedbackOfCompanyToUserByUserId = async (userId) => {
    const header = await getToken();
    const res = await fetch(
      `${baseURL}rateFeedback/getAllRateFeedbackOfCompanyToUser/${userId}`,
      {
        headers: header,
        cache : 'no-store'
      }
    );
    const data = await res.json();
    return data; 
};

export const getUserDetailService = async () => {
  const header = await getToken();
  const session = await getServerSession(authOptions);
  const userId = session?.user?.payload?.userId;

  const res = await fetch(`${baseURL}users/getUserById/${userId}`, {
    headers: header,
    cache : 'no-store'
  });

  const data = await res.json();
  return data;
};
