import { applyPost } from "@/service/apply.service";
import { acceptApply, rejectApply } from "@/service/application.Service";

export const applyPostForm = async (applyData) => {
    console.log("Data in action:", applyData);
    const response = await applyPost(applyData);
    console.log("Data from action:", response);
    return response;
};

export const acceptApplyAction = async (applyId) => {
    return await acceptApply(applyId);
};

export const rejectApplyAction = async (applyId) => {
    return await rejectApply(applyId);
};