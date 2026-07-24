"use client";

import React, { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { acceptApplyAction, rejectApplyAction } from "@/action/applyAction";

function ApplicationDecisionButtons({ applyId, status }) {
    const router = useRouter();
    const [pending, setPending] = useState(false);

    const handleDecision = async (action, successMessage) => {
        setPending(true);
        try {
            const res = await action(applyId);
            if (res?.code === 200 || res?.status === "OK") {
                toast.success(successMessage);
                router.refresh();
            } else {
                toast.warning(res?.message || res?.detail || "Could not update this application.");
            }
        } finally {
            setPending(false);
        }
    };

    if (status && status.toUpperCase() !== "PENDING") {
        return (
            <div className={`rounded-full px-4 py-1.5 text-paragraph14_medium w-fit ${status.toUpperCase() === "ACCEPTED" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {status.toUpperCase() === "ACCEPTED" ? "Accepted" : "Rejected"}
            </div>
        );
    }

    return (
        <div className="flex gap-3">
            <button
                type="button"
                disabled={pending}
                onClick={() => handleDecision(acceptApplyAction, "Application accepted.")}
                className="py-2 px-5 rounded-lg text-paragraph14_medium font-medium text-white bg-primary disabled:opacity-50"
            >
                Accept
            </button>
            <button
                type="button"
                disabled={pending}
                onClick={() => handleDecision(rejectApplyAction, "Application rejected.")}
                className="py-2 px-5 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray_slate disabled:opacity-50"
            >
                Reject
            </button>
        </div>
    );
}

export default ApplicationDecisionButtons;
