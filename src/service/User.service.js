"use server";
import { getToken } from "@/app/api/auth/GetToken";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { baseURL } from "@/utils/constants";
import { getServerSession } from "next-auth";
import { parseJsonResponse } from "@/utils/parseJsonResponse";
export const GetAllUserById = async (Id) => {
  const header = await getToken();
  const session = await getServerSession(authOptions);
  console.log("SessionInService", session);
  const userId = session?.user?.payload?.userId;
  const res = await fetch(
    `${baseURL}rateFeedback/getAllRateFeedbackOfUser/${userId}`,
    {
      headers: header,
    }
  );
  const data = await res?.json();
  console.log("data user is", data);
  return data;
};
//update user profile details
export const updateUserProfileDetailService = async (newUserInfo) => {
  const header = await getToken();
  const res = await fetch(`${baseURL}users/updateUser`, {
    method: "PUT",
    headers: header,
    body: JSON.stringify(newUserInfo),
  });
  const data = await res.json();
  console.log("data update", data);
  return data;
};
//get user details
export const getUserDetailService = async () => {
  const header = await getToken();
  const session = await getServerSession(authOptions);
  const userId = session?.user?.payload?.userId;

  const res = await fetch(`${baseURL}users/getUserById/${userId}`, {
    cache: "no-store",
    next: {tags: ['userProfile']},
    headers: header,
  });

  const data = await res.json();
  return data;
};

//update user experience
export const updateUserExperienceService = async (newUserInfo) => {
  const header = await getToken();
  console.log("new user info", newUserInfo)

  const userExperience = {
    experience: newUserInfo
  }
  const res = await fetch(`${baseURL}users/insertUserExperience`, {
    method: "PUT",
    headers: header,
    body: JSON.stringify(userExperience),
  });
  const data = await res.json();
  return data;
};

//update user's profile image
export const updateProfileImageService = async (file) => {
  // console.log("User profile : ", file);
  const header = await getToken();
  const session = await getServerSession(authOptions);
  const email = session?.user?.payload?.email;
  const res = await fetch(
    `${baseURL}files/uploadUserProfile/${email}`,
    {
      method: "POST",
      // Only forward Authorization; Content-Type must stay auto-set by fetch
      // so the multipart boundary for FormData is generated correctly.
      headers: { Authorization: header.Authorization },
      body: file
    }
  );
  const data = await res?.json();

  return data;
};

//update user's password
export const updateUserPasswordService = async (newPassword) => {
  const header = await getToken();
  const session = await getServerSession(authOptions);
  const email = session?.user?.payload?.email;

  const updatePasswordData = {
    currentPassword: newPassword.currentPassword,
    password: newPassword.password,
    confirmPassword: newPassword.confirmPassword
  }
  const res = await fetch(`${baseURL}auths/reset?email=${email}`, {
    method: "PUT",
    headers: header,
    body: JSON.stringify(updatePasswordData),
  });
  const data = await res.json();
  return data;
}

export const getUserById = async (id) => {
  if (id == null || id === "undefined" || id === "") {
    return null;
  }
  const header = await getToken();
  const res = await fetch(`${baseURL}users/getUserById/${id}`, {
    headers: header,
    cache: "no-store",
    method: "GET",
    next: { tags: ["user"] },
  });
  return parseJsonResponse(res);
};
export const deleteUserExperienceService = async () =>{
  const header = await getToken();
  const res = await fetch(`${baseURL}users/deleteUserExperience`, {
    method: "PUT",
    headers: header,
  });
}