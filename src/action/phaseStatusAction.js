"use server";
import { updatePhaseStatus } from "@/service/phaseStatus.service";

export const updatePhaseStatusAction = async (phaseId, status) => {
    const response = await updatePhaseStatus(phaseId, status);
    return response;
};
