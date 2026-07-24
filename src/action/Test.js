"use server"


import { GetAllTaskByPhaseId} from "@/service/Task.Service";

const { uploadImage} = require("@/service/CompanyService");

export async function handleUploadImage(formData){
        const res = await uploadImage(formData)
        console.log("sdfsadf", res)
        return res;
};

export async function getTaskByIdAction(id){
        const res = await GetAllTaskByPhaseId(id); 
        return await res; 
}