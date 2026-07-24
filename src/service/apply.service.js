"use server"
import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const applyPost = async (applyData) => {
    const headers = await getToken();

    try {
        const response = await fetch(`${baseURL}apply/createApply`, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(applyData),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error posting apply form:', error);
        throw error;
    }
};

export const getApplyByCompanyId = async (companyId) => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}apply/getApplyByCompanyId/${companyId}`,{
        headers : header,
        method : 'GET',
    })
    const data = await res.json(); 
    return data;
}