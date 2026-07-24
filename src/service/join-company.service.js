"use server"
import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const joinCompany = async (code) => {
    const headers = await getToken();
    try {
        const res = await fetch(`${baseURL}company/join-company?code=${code}`, {
            method: "POST",
            cache: "no-store",
            headers: headers
        });

        if (!res.ok) {
            const errorData = await res.json();
            console.error("API response error data:", errorData);
            if (res.status === 404 && errorData.detail && errorData.detail.includes("User already exists in the company")) {
                throw new Error("User already exists in the company.");
            } else {
                throw new Error(`Error: ${errorData.title || res.statusText}`);
            }
        }
        return res;
    } catch (error) {
        console.error("Error in joinCompany function:", error);
        throw error;
    }
};