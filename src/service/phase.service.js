'use server'
import { getToken } from "@/app/api/auth/GetToken"
import { baseURL } from "@/utils/constants";

export const joinPhaseByLink = async (code) => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}phases/joinPhaseByLink?code=${code}`,{
        method : 'POST',
        cache : 'no-store',
        headers : header
    }); 
    const data = await res?.json(); 
    return data; 
}