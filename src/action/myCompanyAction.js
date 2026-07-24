"use server"

import { deleteCompanyCard, insertCompanyService, updateCompanyCard } from "@/service/CompanyService";
import getAllMyCompany from "@/service/myCompany";
import { revalidateTag } from "next/cache";

async function FetchMyCompany() {
        const myCompany = await getAllMyCompany();
        revalidateTag('company')
        return myCompany;
}

export default FetchMyCompany

export const handleMyCompany = async () => {
        const myCompany = await getAllMyCompany();
        revalidateTag('company')
        return myCompany;
}


export const createCompanyAction = async (createCompany) => {
        try {
                const response = await insertCompanyService(createCompany);
                if (response?.code === 201) {
                   revalidateTag('company');
                   return response;
                }
               
        } catch (error) {
                console.error("Error:", error);
        }
};

export const deleteCompanyAction = async (companyId) => {
        const response = await deleteCompanyCard(companyId);
        if (response?.status === "OK") {
                revalidateTag('company');
        }
        return response;
}

export const updateCompanyCardAction = async (companyId, newCompany) => {
        console.log(" company action dfdf ", newCompany)
        try {
                const updateCompany = {
                        name: newCompany?.name,
                        email: newCompany?.email,
                        phone: newCompany?.phone,
                        address: newCompany?.address,
                        description: newCompany?.description,
                        profileImage: newCompany?.profileImage,
                        coverImage: newCompany?.coverImage

                }
                console.log(updateCompany, "3454");
                const response = await updateCompanyCard(companyId, updateCompany);
                if(response.code === 200){
                   revalidateTag('company'); 
                   console.log(response); 
                   return response;   
                }
                console.log(response);             
        }catch(error){
                console.log("Error:",error);
        }
       
        
}