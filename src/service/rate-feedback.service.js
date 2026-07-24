import { getToken } from "@/app/api/auth/GetToken"
import { baseURL } from "@/utils/constants";

export const getAllRateAndFeedbackOfCampany = async (id) =>{
    const header = await getToken();

    const res = await fetch(`${baseURL}rateFeedback/getAllRateFeedbackOfCompany/${id}`,{
        headers: header
    }); 
    const data = await res?.json();    
    return data;
}