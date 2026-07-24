'use server'

import { getAllCompany, getAllMembersInCompany, joinCompanyByCode } from "@/service/CompanyService"
import { revalidateTag } from "next/cache"

export async function handleJoinCompany(code){
    const newCode = { 
        code: code.get("code")
    } 
    const res = await joinCompanyByCode(newCode);
    revalidateTag('company');
    return res;
}

export async function handleMemberAction(companyId){
    const respone = await getAllMembersInCompany(companyId);
    revalidateTag('company');
    return respone;
}

export async function handleFetchAllCompanies(){
    const data = await getAllCompany();
    console.log("data",data);
    revalidateTag('company');
    return data;
}