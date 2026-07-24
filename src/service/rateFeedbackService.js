import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const userRateToCompany = async (feedback, rateValue, companyId) => {

    try {
        const header = await getToken();

        const requestBody = {
            feedback: feedback,
            rateValue: rateValue,
            companyId: companyId
        };

        const res = await fetch(`${baseURL}rateFeedback/rateAndFeedbackUser`, {
            method: 'POST',
            headers: header,
            body: JSON.stringify(requestBody)
        });

        if (!res.ok) {
            throw new Error('Failed to rate and provide feedback');
        }

        const data = await res.json();
        console.log("Data fetch in service: ", data);
        return data;
    } catch (error) {
        console.error('Error while rating and providing feedback:', error.message);
        throw error;
    }
};