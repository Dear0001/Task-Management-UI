"use client";

import { inviteMember } from "@/service/CompanyService";
import { ASSIGNABLE_ROLES } from "@/utils/roleUtils";
import React from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const DIALOG_ID = "invite-member-dialog";

function InviteMemberForm({ companyId }) {
    const router = useRouter();

    const handleInvite = async (formData) => {
        const email = formData.get("email");
        const roleId = Number(formData.get("roleId"));
        const res = await inviteMember({ email, companyId, roleId });

        if (res?.status === "OK" || res?.code === 201) {
            toast.success("Member invited successfully.");
            router.refresh();
        } else {
            toast.warning(
                res?.message || res?.detail || "Could not invite this member. Check the email and try again.",
                { role: "alert" }
            );
        }
        return res;
    };

    return (
        <div>
            <button
                type="button"
                className="bg-primary hover:bg-blue-600 transition py-2 px-5 rounded-lg text-paragraph14_medium font-medium text-white"
                onClick={() => document.getElementById(DIALOG_ID).showModal()}
            >
                Invite Member
            </button>

            <dialog id={DIALOG_ID} className="modal">
                <div className="absolute bg-white 2xl:w-[406px] 2xl:p-4 shadow-around top-50 rounded-2xl border md:left-[30%] 2xl:left-[40%]">
                    <div className="text-center">
                        <h1 className="block text-xl font-bold text-primary 2xl:mb-4 dark:text-white">
                            Invite Member
                        </h1>
                    </div>
                    <form action={handleInvite} method="dialog">
                        <div className="mx-3 mt-2">
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                className="shadow-sm bg-white border border-blue-300 text-black text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-primary block w-[349px] h-[54px] p-2.5"
                                placeholder="member's email"
                            />
                        </div>
                        <div className="mx-3 mt-3">
                            <select
                                id="roleId"
                                name="roleId"
                                required
                                className="shadow-sm bg-white border border-blue-300 text-black text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-primary block w-[349px] h-[54px] p-2.5"
                                defaultValue=""
                            >
                                <option value="" disabled>Select a role</option>
                                {ASSIGNABLE_ROLES.map((role) => (
                                    <option key={role.roleId} value={role.roleId}>
                                        {role.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="mt-3 mx-3 gap-3 flex justify-end">
                            <button
                                type="reset"
                                onClick={() => document.getElementById(DIALOG_ID).close()}
                                className="py-3 px-6 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray_slate"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                onClick={() => document.getElementById(DIALOG_ID).close()}
                                className="py-3 px-6 rounded-lg text-paragraph14_medium font-medium text-white bg-primary"
                            >
                                Invite
                            </button>
                        </div>
                    </form>
                </div>
            </dialog>
        </div>
    );
}

export default InviteMemberForm;
