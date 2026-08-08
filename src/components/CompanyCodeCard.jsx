"use client";

import React, { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { toast } from "react-toastify";

const CompanyCodeCard = ({ companyCode, canSeeInviteCode }) => {
  const [copied, setCopied] = useState(false);

  return (
    <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            Company Code
          </p>
          <p className="mt-3 text-md font-semibold text-slate-950 truncate">
            {canSeeInviteCode ? companyCode : "••••••••••••"}
          </p>
        </div>
        {canSeeInviteCode && (
          <CopyToClipboard
            text={companyCode}
            onCopy={() => {
              setCopied(true);
              toast.success("Company code copied to clipboard.");
            }}
          >
            <button className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-blue-50 px-2 py-1.5 text-sm font-semibold text-primary transition hover:bg-blue-100">
              {copied ? "Copied" : "Copy"}
            </button>
          </CopyToClipboard>
        )}
      </div>
      <p className="mt-4 text-sm text-slate-500">
        Share this code to join the workspace.
      </p>
    </div>
  );
};

export default CompanyCodeCard;
