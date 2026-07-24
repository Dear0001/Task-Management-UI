"use server";
import {
  deleteUserExperienceService,
  getUserDetailService,
  updateProfileImageService,
  updateUserExperienceService,
  updateUserPasswordService,
  updateUserProfileDetailService,
} from "@/service/User.service";
import { revalidateTag } from "next/cache";

export const updateUserDetailAction = async (userInfo) => {
  console.log("userInfo", userInfo);
  const newUserInfo = {
    firstName: userInfo.firstName,
    lastName: userInfo.lastName,
    gender: userInfo.gender,
    dob: userInfo.dob,
    bio: userInfo.bio,
  };
  const res = await updateUserProfileDetailService(newUserInfo);

  return res;
};
// Update user Experince
export const updateuserExperienceAction = async (userInfo) => {
  console.log("user info. ",userInfo)

  const res = await updateUserExperienceService(userInfo);
  console.log("res ",res)
  return res;
};
// export const updateUserProfileAction = async (userInfo) => {
//     const newUserProfile  = {
//         avatar: userInfo.avatar
//     }
//     const res = await updateProfileImageService(newUserProfile);
//     return res;
// }
export const updateUserProfileAction = async (file) => {
  console.log("form data in update image uction", file);
  const res = await updateProfileImageService(file);
  return res;
};
//update user's password
export const updateUserPasswordAction = async (newPassword) =>{
  
  const res = await updateUserPasswordService (newPassword);
  return res;
}
export const getUserDetailsAction = async () => {
  const res = await getUserDetailService();
  revalidateTag('userProfile');
  return res;
}
export const deleteUserExperienceAction = async () => {
  await deleteUserExperienceService();
}
