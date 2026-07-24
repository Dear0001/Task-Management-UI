import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";
import { parseJsonResponse } from "@/utils/parseJsonResponse";

// Function to fetch all tasks
export const getAllTask = async (userInfo) => {
    const header = await getToken();
    try {
        // Make the API request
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

export const TaskTable = async () => {
    const header = await getToken();
    const res = await fetch(`${baseURL}dashboard/getAllTasks?offset=1&limit=100`, {
        headers: header,
        cache: "no-store",
    });
    if (!res.ok) {
        console.warn(`TaskTable: HTTP ${res.status} (e.g. no session at build time)`);
        return { payload: [] };
    }
    const data = (await parseJsonResponse(res)) ?? { payload: [] };
    return data;
};


