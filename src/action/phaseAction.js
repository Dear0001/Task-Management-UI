"use server"

import { getPhaseMembersByPhaseId } from "@/service/project_detail.service";

// import CreateMyCompany from "@/components/CreateMyCompany";
// import { getAllMembersInCompany } from "@/service/CompanyService";

const { createPublicPhaseService, createPrivatePhaseService, removeMemberFromPhaseByPhaseIdService, assignRoleToUserByPhaseIdService } = require("@/service/phaseService");

async function createPhaseAction(phaseInfo) {
    
    console.log("phase info in action",phaseInfo);

    const res = await createPublicPhaseService(phaseInfo);
    console.log("postPhase", res);
    return res;
}

export default createPhaseAction;

export const createPrivatePhaseAction = async (phaseInfo) => {
    console.log("useridinactio",phaseInfo.userIds);
    const response = await createPrivatePhaseService(phaseInfo);
   
    return response;
}

export const handleRemoveMemberfromPhaseAction = async (phaseId, userId) => {
    console.log("dfghjk",userId);
    console.log("fvgbnm",phaseId)
    const neweUserId = {
        userIds: userId
    };

   await removeMemberFromPhaseByPhaseIdService (phaseId, neweUserId);
}

// Owner/PM-only: assign a single user's role within a phase (e.g. promote to PHASE_LEAD).
export const assignRoleToUserInPhaseAction = async (phaseId, userId, roleId) => {
    const roleInfo = {
        userIds: [userId],
        roleId: [roleId],
    };
    return await assignRoleToUserByPhaseIdService(phaseId, roleInfo);
}


