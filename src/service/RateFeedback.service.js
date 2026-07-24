import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const InsertRateFeedbackService = async (RateFeedbackdata) => {
    try {
        const header = await getToken();
        const res = await fetch(`${baseURL}rateFeedback/rateAndFeedbackCompany`, {
            method: 'POST',
            headers: header,
            body: JSON.stringify(RateFeedbackdata)
        });

        const data = await res.json();
        console.log("ratefeedback", data);
        return data;
    } catch (error) {
        console.error('Error inserting rate feedback:', error);
        throw error; 
    }
};

