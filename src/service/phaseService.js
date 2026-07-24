"use server";
import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const getPhaseById = async (id) => {
  const header = await getToken();
  const res = await fetch(`${baseURL}phases/getPhaseById/${id}`, {
    headers: header,
    cache: "no-store",
  });
  const data = await res.json();
  return data;
};

export const createPublicPhaseService = async (phaseInfo) => {
    const newPhaseInfo = {
        name: phaseInfo.name, 
        description: phaseInfo.description,
        price: phaseInfo.price, 
        image: phaseInfo.image,
        projectId: phaseInfo.projectId,
    };
  const header = await getToken();

  const res = await fetch(`${baseURL}phases/createPublicPhase`, {
    method: "POST",
    headers: header,
    body: JSON.stringify(newPhaseInfo),
  });
  const data = await res.json();
  return data;
};


export const createPrivatePhaseService = async (phaseInfo) => {
  console.log("useridinservice",phaseInfo. userIds)
  const newPhaseInfo = {
    name: phaseInfo.name, 
    description: phaseInfo.description,
    price: phaseInfo.price, 
    image: phaseInfo.image,
    projectId: phaseInfo.projectId,
    userId: phaseInfo.userIds
    
};
console.log("first",newPhaseInfo)
  const header = await getToken();

  const res = await fetch(`${baseURL}phases/createPrivatePhase`, {
    method: "POST",
    headers: header,
    body: JSON.stringify(newPhaseInfo),
  });
  const data = await res.json();
  console.log("data in servce private phase", data);
  return data;
};
export const removeMemberFromPhaseByPhaseIdService = async (phaseId, userId) => {
    const header = await getToken();
    console.log("ghk",userId);
    console.log("zxzcvb",phaseId)
      const res = await fetch(`${baseURL}phases/removeMemberFromPhaseByPhaseId/${phaseId}`, {
          method: "DELETE",
         headers : header,
         body: JSON.stringify(userId),
      });
      console.log("hhh",res)
};
export const assignRoleToUserByPhaseIdService = async (phasId, roleInfo) => {
  const header = await getToken();
  const res = await fetch (`${baseURL}phases/assignRoleToUserByPhaseId/${phasId}`,{
    method: "PUT",
    headers: header,
    body: JSON.stringify(roleInfo),
    
  });
  console.log("res in asign role",res)
  const data = await res.json();
  console.log("data update", data);
  return data;
}
