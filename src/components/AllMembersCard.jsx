"use client";

import React from "react";
import { mediaUrl } from "@/utils/mediaUrl";
import Removemember from "@/components/Removemember";
import InviteMemberForm from "@/components/InviteMemberForm";
import Image from "next/image";
import Link from "next/link";

const AllMembersCard = ({
  visibleMembers,
  isCompanyAdmin,
  currentUserId,
  companyId,
}) => {
  return (
    <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header Section */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            Members
          </p>
          <p className="mt-2 text-sm text-slate-700">
            {visibleMembers.length} members
          </p>
        </div>
        {isCompanyAdmin && <InviteMemberForm companyId={companyId} />}
      </div>

      {/* Members List Container */}
      <div className="mt-5 rounded-[24px] bg-slate-50 p-3">
        {visibleMembers.length > 0 ? (
          <div className="flex max-h-[360px] flex-col gap-2 overflow-y-auto no-scrollbar pr-1">
            {visibleMembers.map((row) => (
              <div
                key={row.userId}
                className="flex items-center justify-between gap-3 rounded-2xl bg-white p-3 shadow-sm transition hover:bg-slate-100/80"
              >
                {/* Clickable Profile Area */}
                <Link
                  href={`/userprofile/${row?.userId}`}
                  className="flex min-w-0 flex-1 items-center gap-3"
                >
                  <div className="h-11 w-11 flex-shrink-0 overflow-hidden rounded-full bg-slate-100">
                    <Image
                      className="h-full w-full object-cover"
                      src={
                        row?.avatar == null
                          ? row?.gender === "male"
                            ? "/assets/images/default_profile_male.svg"
                            : row?.gender === "female"
                            ? "/assets/images/default_profile_female.svg"
                            : "/assets/images/default_profile_male.svg"
                          : `${mediaUrl(row?.avatar)}`
                      }
                      width={44}
                      height={44}
                      alt="profile"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-950">
                      {row?.firstName} {row?.lastName}
                    </p>
                    <p className="truncate text-xs uppercase text-slate-500">
                      {String(row?.roleName ?? "").replaceAll("_", " ")}
                    </p>
                  </div>
                </Link>

                {/* Remove Member / Action Button Area */}
                {isCompanyAdmin &&
                currentUserId != null &&
                row.userId !== currentUserId ? (
                  <div>
                    <Removemember companyId={companyId} userId={row.userId} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-slate-100 p-6 text-center text-sm text-slate-500">
            No members yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default AllMembersCard;