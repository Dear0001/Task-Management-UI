'use server'
import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const GetTaskById = async (id)=> {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}tasks/findTaskById/${id}`,{
        cache : 'no-store',
        headers : header, 
        method : 'GET'
    });
    const data = await res.json(); 
    return data; 
}

export const GetAllTaskByPhaseId = async (id)=> {
    const header = await getToken(); 
    const res = await fetch(`${baseURL}tasks/getAllTaskByPhaseId/${id}`,{
        cache : 'no-store',
        headers : header,
        next : {tags : ['GetAllTask']} 
    });
    const data = await res.json(); 
    return data; 
}

export const UploadFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${baseURL}files/uploadFile`, {
      method: 'POST',
      body: formData,
  });
  return res.json();
};
  
  
  export const CreateTask = async (NewTask) => {
    const header = await getToken();
    const res = await fetch(`${baseURL}tasks/createTask`, {
      headers: header,
      cache: 'no-store',
      method: 'POST',
      body: JSON.stringify(NewTask),
    });
    const data = await res?.json();
    return data;
  };
  
  export const getTaskById = async (id) => { 
    const header = await getToken(); 
    const res = await fetch(`${baseURL}tasks/findTaskById/${id}`,{
      method : 'GET',
      headers : header,
      cache : 'no-store'
    }); 
    const data = await res?.json(); 
    return data; 
  }
  
  export const deletTaskById = async (id) => {
    console.log("eioaefiafoaef",id)
    const header = await getToken(); 
    const res = await fetch(`${baseURL}tasks/deleteTaskById/${id}`,{
      headers :header,
      method : 'DELETE',
      cache : 'no-store',
    }); 
    const data = await res?.json(); 
    return data; 
  }

 export const SubmitTask = async (formData) => {
    const header = await getToken();
    const res = await fetch(`${baseURL}tasks/submitTask`, {
        headers: header,
        cache: 'no-store',
        method: 'POST',
        body: JSON.stringify(formData),
    });
    return res.json();
};

  export const getcountUserInATaskSubmissionById = async (id) => { 
    const header = await getToken(); 
    const res = await fetch(`${baseURL}tasks/countUserInATaskSubmission/${id}`,{
      method : 'GET',
      headers : header,
      cache : 'no-store'
    }); 
    const data = await res?.json(); 
    return data; 
  }

  export const gettaskMember= async (id) => { 
    const header = await getToken(); 
    const res = await fetch(`${baseURL}tasks/taskMember/${id}`,{
      method : 'GET',
      headers : header,
      cache : 'no-store'
    }); 
    const data = await res?.json(); 
    return data; 
  }  

  export const getAllSubmitDataByTaskId = async (id) => { 
    const header = await getToken(); 
    const res = await fetch(`${baseURL}tasks/getAllSubmitDataByTaskId/${id}`,{
      method : 'GET',
      headers : header,
      cache : 'no-store'
    }); 
    const data = await res?.json(); 
    return data; 
  }

