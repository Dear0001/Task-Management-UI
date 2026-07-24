"use server"
import { deleteProjectService, getAllProject, getProjectCardByIdService, insertProjectService, updateProjectCard } from "@/service/project.service";

import { revalidateTag } from "next/cache";

export const getAllProjectAction = async ({ params }) => {
    const data = await getAllProject(params.companyId);

    return {
        props: {
            projectData: data.payload || [],
            companyId: params.companyId,

        },
    };
};

export default getAllProjectAction;

export const createProjectAction = async (createProject) => {
    try {
        const response = await insertProjectService(createProject);
        console.log(response);
        if (response?.code === 201) {
            revalidateTag('project');
        }
        return response;
    } catch (error) {
        console.log("Error:", error);
        return {
            code: 500,
            message: error?.message || "The project could not be created.",
        };
    }

}
export const updateProjectByIdAction = async (projectId, newProject) => {
    const updateProject = {
        projectName: newProject?.projectName,
        description: newProject?.description,
        companyId: newProject?.companyId,
        projectMangerId: newProject?.projectMangerId

    }
    const response = await updateProjectCard(projectId, updateProject);
    revalidateTag('project');
    return response;

}
export const daleteProjectAction = async (projectId) => {
    try {
        const response = await deleteProjectService(projectId);
        if(response?.status === "OK"){
            revalidateTag("project");
            
        }  
        console.log(response);
        return response;  
    }catch(error){
        console.log("Error",error);
    }

}