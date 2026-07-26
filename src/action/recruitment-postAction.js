import {postFormData, updatePostRecruitment} from "@/service/recruitment-post.service";
// import {revalidateTag} from "next/cache";

export const createPostRecruitment = async (createRecruitmentPost) => {
    const response = await postFormData(createRecruitmentPost);
    // revalidateTag('recruitment')
    console.log("recruitment Data from action  : ", response)
    return response;
}

export const updatePostRecruitmentAction = async (postId, updateRecruitmentPost) => {
    const response = await updatePostRecruitment(postId, updateRecruitmentPost);
    console.log("update recruitment Data from action  : ", response)
    return response;
}