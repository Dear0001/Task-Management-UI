'use server'
import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";
import { parseApiResponse } from "@/lib/parse-api-response";

export const GetAllPhaseByProjectID = async (companyID,projectId) =>{ 
    const header = await getToken(); 
    const res = await fetch(`${baseURL}dashboard/getAllPhaseByProjectId/${companyID}/${projectId}`,{
        headers : header, 
        cache : 'no-store',
    }); 
    return parseApiResponse(res);
}

export const DeletePhaseById = async (id) => { 
    const header = await getToken(); 
    const res = await fetch(`${baseURL}phases/deletePhaseById/${id}`,{
        method: 'DELETE',
        headers : header
    });
    return parseApiResponse(res);
}

export const getPhaseByPhaseId = async (id) => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}phases/getPhaseMembersByPhaseId/${id}`,{
        method : 'GET',
        headers : header
    });
    return parseApiResponse(res);
}

export const getAPhaseByPhaseId = async (id) => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}phases/getPhaseById/${id}`,{
        method : 'GET',
        headers : header,
        cache : 'no-store'
    });   
    return parseApiResponse(res);
}

export const getPhaseMembersByPhaseId = async (id) => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}phases/getPhaseMembersByPhaseId/${id}`,{
        method : 'GET',
        headers : header, 
        cache : 'no-store',
    }); 
    return parseApiResponse(res);
}

export const getReportByPhaseId = async (id) => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}reports/getReportByPhaseId/${id}?offset=1&limit=5`,{
        headers : header,
        method : 'GET',
        cache : 'no-store',
    });
    return parseApiResponse(res);
}

export const updatePhaseType = async (id, type) => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}phases/changePhaseType/${id}/type?isPrivate=${type}`,{
        headers : header,
        method : 'PUT',
        cache  : 'no-store'
    }); 
    const data = await parseApiResponse(res);
    if (!res.ok && !data.code) {
        data.code = res.status;
    }
    if (res.ok && data.id != null && data.code == null) {
        return { code: 200, payload: data, message: "Phase type updated" };
    }
    return data;
}

export const updatePublicPhaseById = async (id, newData) => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}phases/updatePublicPhaseById/${id}`,{
        headers : header,
        method : 'PUT',
        cache : 'no-store',
        body : JSON.stringify(newData)
    });
    const data = await parseApiResponse(res);
    if (!res.ok && !data.code) {
        data.code = res.status;
        data.message = data.detail ?? data.message ?? "Failed to update phase";
    }
    return data;
}

export const updatePrivatePhaseById = async (id, newData) => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}phases/updatePrivatePhaseById/${id}`,{
        headers : header,
        method : 'PUT',
        cache : 'no-store',
        body : JSON.stringify(newData)
    });
    const data = await parseApiResponse(res);
    if (!res.ok && !data.code) {
        data.code = res.status;
        data.message = data.detail ?? data.message ?? "Failed to update phase";
    }
    return data;
}

export const updateTaskStatus = async (taskId,phaseId,companyId,taskStatus) => {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}tasks/updateTaskStatus/${taskId}/${phaseId}/${companyId}`,{
        headers : header, 
        method : 'PUT' , 
        cache : 'no-store', 
        body : JSON.stringify(taskStatus)
    }); 
    return parseApiResponse(res);
}

export const getTaskMembersByTaskId = async (id) => {
    const header = await getToken();
    const res = await fetch(`${baseURL}tasks/taskMember/${id}`,{
        headers : header,
        method : 'GET',
        cache : 'no-store'
    })
    return parseApiResponse(res);
}

export const updateTaskById = async (id,newTask) => { 
    const header = await getToken(); 
    const res = await fetch(`${baseURL}tasks/updateTaskById/${id}`,{
        method : 'PUT',
        headers : header,
        cache : 'no-store',
        body : JSON.stringify(newTask)
    })
    return parseApiResponse(res);
}
