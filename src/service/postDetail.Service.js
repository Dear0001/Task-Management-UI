import { getToken } from "@/app/api/auth/GetToken"
import { baseURL } from "@/utils/constants";

export const getAPostById = async (id) => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}postRecruitments/getPostRecruitmentById/${id}`,{
        headers : header,
        method : 'GET',
    })
    const data = await res.json(); 
    return data;
}