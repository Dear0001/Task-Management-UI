"use server"
import { baseURL } from "@/utils/constants";
    import { getToken } from "@/app/api/auth/GetToken";

export const postFormData = async (createRecruitmentPost) => {
    const headers = await getToken();

    try {
        const response = await fetch(`${baseURL}postRecruitments/createPostRecruitment`, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(createRecruitmentPost),
        });

        console.log("Response Status:", response);
        const data = await response.json();
        console.log("Response Data:", data);

        return data;
    } catch (error) {
        console.error('Error posting form data:', error);
        throw error;
    }
};

export const updatePostRecruitment = async (postId, updateRecruitmentPost) => {
    const headers = await getToken();

    try {
        const response = await fetch(`${baseURL}postRecruitments/updatePostRecruitmentById/${postId}`, {
            method: 'PUT',
            headers: headers,
            body: JSON.stringify(updateRecruitmentPost),
        });

        console.log("Response Status:", response);
        const data = await response.json();
        console.log("Response Data:", data);

        return data;
    } catch (error) {
        console.error('Error posting form data:', error);
        throw error;
    }
}