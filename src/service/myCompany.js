import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

async function getAllMyCompany() {
        const header = await getToken();
        const res = await fetch(`${baseURL}dashboard/getAllOwnCompanies?offset=1&limit=5`,
                {
                        headers: header,
                        next: { tags: ["company"] },
                        cache: "no-store"
                }
        );
        const data = await res.json();
        return data;
}

export default getAllMyCompany