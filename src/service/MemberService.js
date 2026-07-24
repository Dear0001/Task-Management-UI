"use server"
import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const deleteMemberService = async (userId,companyId) =>{
    const header = await getToken();
    const res = await fetch(baseURL+"company/remove/"+userId+"/from/"+companyId,{
        method:"DELETE",
        headers : header,
        next : {tags:['member']}
    })
    const data = await res?.json();
    console.log("object" ,data);
    return data;
}