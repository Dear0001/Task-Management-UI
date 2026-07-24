"use server";

import { loginWithGoogle } from "@/service/authService";

export default async function signupAction(currentState) {
    const newUser = {
        firstName: currentState.firstname,
        lastName: currentState.lastname,
        avatar: currentState.avatar,
        email: currentState.email
    };

    try {
        const response = await loginWithGoogle(newUser);

        if (response.code === 201) {
            console.log("Registration successful");
            console.log("Data registered:", newUser);
            return { success: true, message: "Registration successful" };
        } else {
            console.log("Registration failed:", response.message || "Unknown error");
            return { success: false, message: response.message || "Unknown error" };
        }
    } catch (error) {
        console.error(
            "Error during sign up:",
            error.message
        );
        return { success: false, message: error.message };
    }
}
