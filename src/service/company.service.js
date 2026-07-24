//get token from cookies
import { getToken } from "@/app/api/auth/GetToken"
import { baseURL } from "@/utils/constants";

//get company profile service
export const getCompanyProfileService = async (id) =>{
    const header = await getToken();

    const res = await fetch(`${baseURL}company/getCompanyByIdWithRating/${id}`,{
        headers: header
    }); 
    const data = await res.json();    
    return data;
}