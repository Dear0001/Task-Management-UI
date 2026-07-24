'use server'
import { GetAllTaskByPhaseId } from "@/service/Task.Service";
import { revalidateTag } from "next/cache";

export const getAllTask = async (id) => { 
    const response = await GetAllTaskByPhaseId(id); 
    revalidateTag("GetAllTask")
    console.log("HSER",response)
    return response; 
}