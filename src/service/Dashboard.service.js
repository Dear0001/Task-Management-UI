'use server'
import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const GetAllCounts = async () =>{
    const header = await getToken();
    const res = await fetch(`${baseURL}dashboard/getAllCount`,{
        headers: header,
        cache : 'no-store'
    });
    const data = await res.json();
    return data;
}

export const GetAllProjects = async () =>{
    const header = await getToken();
    const res = await fetch(`${baseURL}dashboard/getAllProjects?offset=1&limit=20`,{
        headers: header,
        cache : 'no-store'
    });
    const data = await res.json();
    return data;
}

export const GetAllTask = async () =>{
    const header = await getToken();
    const res = await fetch(`${baseURL}dashboard/getAllTasks?offset=1&limit=20`,{
        headers: header,
        cache : 'no-store'
    });
    const data = await res.json();
    return data;
}

export const GetAllReport = async () =>{
    const header = await getToken();
    const res = await fetch(`${baseURL}dashboard/getAllReports?offset=1&limit=11`,{
        headers: header,
        cache : 'no-store'
    });
    const data = await res.json();
    return data;
}

export const GetAllReportById = async (id) =>{
    const header = await getToken();
    const res = await fetch(`${baseURL}reports/getReportById/${id}`,{
        headers: header,
        cache : 'no-store'
    });
    const data = await res.json();
    return data;
}

export const GetAllCompany = async () =>{
    const header = await getToken();
    const res = await fetch(`${baseURL}dashboard/getAllCompanies?offset=1&limit=20`,{
        headers: header,
        cache : 'no-store'
    });
    const data = await res.json();
    return data;
}

export const GetAllOwnCompany = async () =>{
    const header = await getToken();
    const res = await fetch(`${baseURL}dashboard/getAllOwnCompanies?offset=1&limit=20`,{
        headers: header,
        cache : 'no-store'
    });
    const data = await res.json();
    return data;
}
   
export const getPostById = async (id) => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}newsfeed/getNewsfeedByCompany?companyId=${id}&offset=1&limit=5`,{
        headers : header , 
        method : 'GET',
        cache : 'no-store'
    }); 
    const data = await res.json(); 
    return data; ;
}