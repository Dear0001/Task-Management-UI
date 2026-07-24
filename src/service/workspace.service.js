import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const getAllTask = async (userInfo) => {
    const header = await getToken(); 
    try {
        const res = await fetch(`${baseURL}dashboard/getAllCount`, {
            headers: header
        });

        if (!res.ok) {
            console.error(`HTTP error! status: ${res.status}`);
            return;
        }

        try {
            const data = await res.json();
            console.log("get all task from service:", data);
            return data;
        } catch (error) {
            console.error('Failed to parse JSON:', error);
        }
    } catch (error) {
        console.error('Fetch failed:', error);
    }
};
