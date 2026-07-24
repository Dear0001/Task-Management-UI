"use server";

import { registerService } from "@/service/authService";

/**
 * @returns {Promise<
 *   | { success: true }
 *   | {
 *       success: false;
 *       errorKind: "duplicate_email" | "validation" | "server" | "network";
 *       message: string;
 *       fieldErrors?: Record<string, string>;
 *     }
 * >}
 */
export default async function signupAction(currentState) {
    const newUser = {
        firstName: currentState.firstname,
        lastName: currentState.lastname,
        gender: currentState.gender,
        dob: currentState.dob,
        email: currentState.email,
        password: currentState.password,
        confirmPassword: currentState.password,
    };

    const result = await registerService(newUser);

    if (result.ok) {
        return { success: true };
    }

    return {
        success: false,
        errorKind: result.error,
        message: result.message,
        ...(result.fieldErrors ? { fieldErrors: result.fieldErrors } : {}),
    };
}