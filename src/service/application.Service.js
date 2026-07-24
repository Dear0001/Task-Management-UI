"use server"
import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const getAllApplies = async () => {
    const header = await getToken();
    const res = await fetch(`${baseURL}dashboard/getAllApplies`, {
        headers: header, 
        cache: 'no-store'
    });
    const data = await res.json();
    return data.payload;
}

export const getApplyById = async (id) => {
    const header = await getToken();
    const res = await fetch(`${baseURL}apply/getApplyById/${id}`, {
        headers: header,
        cache: 'no-store'
    });
    const data = await res.json();
    return data.payload;
}

// Owner/recruiter-only: accept an application (grants the applicant the post's role).
export const acceptApply = async (id) => {
    const header = await getToken();
    const res = await fetch(`${baseURL}apply/${id}/accept`, {
        method: "PUT",
        headers: header,
        cache: "no-store",
    });
    return await res.json();
}

// Owner/recruiter-only: reject an application.
export const rejectApply = async (id) => {
    const header = await getToken();
    const res = await fetch(`${baseURL}apply/${id}/reject`, {
        method: "PUT",
        headers: header,
        cache: "no-store",
    });
    return await res.json();
}