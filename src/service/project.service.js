'use server'
import { serverAuthorizedFetch } from "@/lib/server-fetch";

export const getAllProject = async (companyId) => {
    const res = await serverAuthorizedFetch(`dashboard/getAllProjectByCompanyId/${companyId}`, {
        method: "GET",
        cache: "no-store",
        next:{tags:['project']},
    });
    const data = await res.json();
    return data;
};


export const insertProjectService = async (projectData) => {
    const payload = {
        ...projectData,
        companyId: Number(projectData.companyId),
        projectMangerId: Number(projectData.projectMangerId),
        description: projectData.description?.trim() || "No description",
    };
    const res = await serverAuthorizedFetch(`project/createProject`, {
        method: "POST",
        next: { tags: ['project'] },
        body: JSON.stringify(payload),
    });
    const data = await res?.json();
    if (!res.ok) {
        return {
            ...data,
            code: data?.code ?? res.status,
            message: data?.detail ?? data?.message ?? "The project could not be created.",
        };
    }
    return data;
};

export const getAllMembersOfCompany = async (companyId) => {
    const response = await serverAuthorizedFetch(`company/members/${companyId}`, {
        method: "GET",
    });
    const data = await response.json();
    return data;
}

export const updateProjectCard = async (projectId, newProject) => {
    const res = await serverAuthorizedFetch(`project/updateProjectById/${projectId}`,{
        method : "PUT",
        next:{tags:['project']},
        body: JSON.stringify(newProject),
    })
    const data = await res?.json();
    return data;

}

export const getProjectCardByIdService = async (projectId) => {
    const res = await serverAuthorizedFetch(`project/getProjectById/${projectId}`, {
        method: "GET",
    })
    const data = await res.json();
    return data;
}


export const deleteProjectService = async (projectId) => {
    const res = await serverAuthorizedFetch(`project/deleteProjectById/${projectId}`,{
        method: "DELETE",
    })
    const data = await res.json();
    return data;
}
