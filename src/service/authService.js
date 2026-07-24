"use server"

import { baseURL } from "@/utils/constants";
import { parseJsonResponse } from "@/utils/parseJsonResponse";

/**
 * Local registration. Returns a structured result so callers can distinguish
 * duplicate email vs validation vs server/network errors (see Queue 7).
 */
export const registerService = async (req) => {
    let res;
    try {
        res = await fetch(`${baseURL}auths/local-register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(req),
        });
    } catch {
        return {
            ok: false,
            error: "network",
            message:
                "Cannot reach the server. Check your network and set NEXT_PUBLIC_API_URL (or backend_url for server-side) to your API base URL, e.g. http://localhost:8080/api/v1/",
        };
    }

    const text = await res.text();
    let body = {};
    if (text) {
        try {
            body = JSON.parse(text);
        } catch {
            return {
                ok: false,
                error: "server",
                message: "Unexpected response from server. Please try again.",
            };
        }
    }

    if (res.ok) {
        const code = body.code;
        if (code === 201 || code === "201") {
            return { ok: true, data: body };
        }
        return {
            ok: false,
            error: "server",
            message: body.message || "Registration could not be completed.",
        };
    }

    const detail = body.detail ?? body.message ?? "";
    const detailLower = String(detail).toLowerCase();

    if (
        detailLower.includes("already exists") &&
        detailLower.includes("email")
    ) {
        return {
            ok: false,
            error: "duplicate_email",
            message:
                detail ||
                "This email is already registered. Please sign in or use another email.",
        };
    }

    const validationMap =
        body.errors && typeof body.errors === "object"
            ? body.errors
            : body.error && typeof body.error === "object"
              ? body.error
              : null;

    if (validationMap) {
        return {
            ok: false,
            error: "validation",
            message: "Please fix the highlighted fields.",
            fieldErrors: validationMap,
        };
    }

    return {
        ok: false,
        error: "server",
        message:
            detail ||
            (res.status === 404
                ? "Registration failed. Please check your details and try again."
                : `Registration failed (${res.status}). Please try again.`),
    };
};

export const loginService = async (userInfo) => {
    const res = await fetch(`${baseURL}auths/local-login`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userInfo)
    });
    const data = (await parseJsonResponse(res)) ?? {};
    if (!res.ok) {
        throw new Error(data.message || 'Something went wrong!');
    } else {
        return data;
    }
    return data;
}

// send otp service
export const sendOTP = async (email) => {
    try {
        const response = await fetch(`${baseURL}auths/send-email?email=${email}`, {
            method: 'POST',
        });

        if (!response.ok) {
            throw new Error('This email is not found. Please try again.');
        }

        const data = await response.json();
        return { success: true, message: 'OTP sent successfully. Please check your email.', data };
    } catch (err) {
        return { success: false, message: err.message };
    }
};

// verify otp service
export const verifyOTP = async (otp) => {
    try {
        const response = await fetch(
            `${baseURL}auths/verify?otp=${encodeURIComponent(String(otp).trim())}`,
            {
                method: 'PUT',
            }
        );

        const text = await response.text();
        let data = {};
        if (text) {
            try {
                data = JSON.parse(text);
            } catch {
                data = {};
            }
        }

        if (!response.ok) {
            const msg =
                data.detail ||
                data.message ||
                'Invalid OTP code. Please try again.';
            throw new Error(msg);
        }

        return data;
    } catch (err) {
        return { success: false, message: err.message };
    }
};

// forget password service
export const forgetPassword = async (email, otpCode, newPassword, confirmPassword) => {
    try {
        const response = await fetch(`${baseURL}auths/change-password?email=${email}&otpCode=${otpCode}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                password: newPassword,
                confirmPassword: confirmPassword
            })
        });
        if (!response.ok) {
            throw new Error('Invalid OTP code. Please try again.');
        }

        const data = await response.json();
        return data;
    } catch (err) {
        return { success: false, message: err.message };
    }
};


// Login with Google service
export const loginWithGoogle = async (userInfo) => {
    try {
        const response = await fetch(`${baseURL}auths/google-auth`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userInfo),
        });

        const text = await response.text();
        let body = {};
        if (text?.trim()) {
            try {
                body = JSON.parse(text);
            } catch {
                body = {};
            }
        }

        if (!response.ok) {
            const msg =
                body?.message ||
                body?.detail ||
                (typeof body === "string" ? body : null) ||
                `Google sign-in failed (${response.status})`;
            throw new Error(msg);
        }

        return body;
    } catch (error) {
        console.error("Error during Google auth:", error.message);
        return { success: false, message: error.message || "Google sign-in failed" };
    }
};