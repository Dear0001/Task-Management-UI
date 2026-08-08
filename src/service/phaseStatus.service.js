"use server"
import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const updatePhaseStatus = async (phaseId, status) => {
    const header = await getToken();
    const res = await fetch(`${baseURL}phases/${phaseId}/status?status=${status}`, {
        method: 'PUT',
        headers: header,
    });
    const data = await res.json();
    return data;
};
