"use client";

import React, { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { acceptApplyAction, rejectApplyAction } from "@/action/applyAction";

function ApplicationDecisionButtons({ applyId, status }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const normalizeStatus = (value) =>
    String(value || "")
      .trim()
      .replace(/[_\s-]+/g, " ")
      .toUpperCase();

  const normalizedStatus = normalizeStatus(status);

  const handleDecision = async (action, successMessage) => {
    setPending(true);
    try {
      const res = await action(applyId);
      if (res?.code === 200 || res?.status === "OK") {
        toast.success(successMessage);
        router.refresh();
      } else {
        toast.warning(
          res?.message || res?.detail || "Could not update this application.",
        );
      }
    } finally {
      setPending(false);
    }
  };

  if (
    normalizedStatus.includes("ACCEPT") ||
    normalizedStatus.includes("APPROVE")
  ) {
    return (
      <div className="rounded-full px-4 py-1.5 text-paragraph14_medium w-fit bg-green-100 text-green-700">
        Accepted
      </div>
    );
  }

  if (
    normalizedStatus.includes("REJECT") ||
    normalizedStatus.includes("DECLINE")
  ) {
    return (
      <div className="rounded-full px-4 py-1.5 text-paragraph14_medium w-fit bg-red-100 text-red-700">
        Rejected
      </div>
    );
  }

  if (
    normalizedStatus.includes("OWNER") &&
    normalizedStatus.includes("PENDING")
  ) {
    return (
      <div className="flex gap-3">
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            handleDecision(acceptApplyAction, "Application accepted.")
          }
          className="py-2 px-5 rounded-lg text-paragraph14_medium font-medium text-white bg-primary disabled:opacity-50"
        >
          Approve
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            handleDecision(rejectApplyAction, "Application rejected.")
          }
          className="py-2 px-5 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray_slate disabled:opacity-50"
        >
          Reject
        </button>
      </div>
    );
  }

  if (normalizedStatus && !normalizedStatus.includes("PENDING")) {
    return (
      <div className="rounded-full px-4 py-1.5 text-paragraph14_medium w-fit bg-yellow-100 text-yellow-700">
        {status}
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          handleDecision(acceptApplyAction, "Application accepted.")
        }
        className="py-2 px-5 rounded-lg text-paragraph14_medium font-medium text-white bg-primary disabled:opacity-50"
      >
        Accept
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          handleDecision(rejectApplyAction, "Application rejected.")
        }
        className="py-2 px-5 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray_slate disabled:opacity-50"
      >
        Reject
      </button>
    </div>
  );
}

export default ApplicationDecisionButtons;
