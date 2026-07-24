//Notification.service.js
import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";

export const GetAllNotification = async () =>{
    const header = await getToken();
    const res = await fetch(`${baseURL}dashboard/getAllNotification?offset=1&limit=200`,{
        headers: header
    });
    const data = await res.json();
    return data;
}

export const GetNotification = async (offset = 1, limit = 10) => {
  const headers = await getToken();
  const res = await fetch(`${baseURL}dashboard/getAllNotification?offset=${offset}&limit=${limit}`, {
    headers: headers,
  });
  const data = await res.json();
  return data;
};

export const GetuserbyId = async (id) => {
  const headers = await getToken();
  const res=await fetch(`${baseURL}users/getUserById/${id}`,{
    headers: headers,
  })
  const data = await res.json();
return data;
}

export const deleteNotification = async (id) => {
  const header = await getToken();
  const res = await fetch(`${baseURL}notification/${id}`, {
      method: "DELETE",
      headers: header,
      next: { tags: ['notifications'] }
  });
  if (!res.ok) {
      throw new Error('Failed to delete notification');
  }
  const data = await res.json();
  return data;
};

export const updateNotificationReadStatus = async (id, isRead) => { 
  const header = await getToken();
  const res = await fetch(`${baseURL}dashboard/updateNotificationStatusById/isRead/${id}?isRead=${isRead}`, {
    method: "PUT",
    headers: header,
  });
  const data = await res.json(); 
  return data; 
};