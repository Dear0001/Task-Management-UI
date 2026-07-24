'use server'
import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const getAllHistory = async () => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}users/getHistory?offset=1&limit=5`, {
        cache: 'no-store',
        headers: header,
        next : {tags: ['history']}
    });
    if (!res.ok) {
        throw new Error('Failed to fetch data');
    }
    const data = await res.json();
    console.log("Data fetch in service ", data);
    return data;
}


export const deleteHistory = async (id) =>{
    const header = await getToken();
    const res = await fetch(`${baseURL}users/deleteHistoryByRateAndFeedbackId/${id}`,
        {
             method: "DELETE",
             headers: header,
             next : {tags: ['history']}
        }
     );
     const data =res?.json();
     return data;
}
