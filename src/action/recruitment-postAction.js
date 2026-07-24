import {postFormData} from "@/service/recruitment-post.service";
// import {revalidateTag} from "next/cache";

export const createPostRecruitment = async (createRecruitmentPost) => {
    const response = await postFormData(createRecruitmentPost);
    // revalidateTag('recruitment')
    console.log("recruitment Data from action  : ", response)
    return response;
}