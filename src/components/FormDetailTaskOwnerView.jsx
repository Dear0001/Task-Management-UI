"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import React, { useState } from "react";
import Image from "next/image";

const FormDetailTaskOwnerView = ({
  datacountUser,
  submitdatabyTaskId,
  isManager = false,
}) => {
  const [expandedProfile, setExpandedProfile] = useState(null);

  const handleExpandToggle = (index) => {
    setExpandedProfile((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div
      className="flex flex-col justify-center mb-[19rem]"
      style={{ height: "fit-content" }}
    >
      <div className="flex flex-col px-5 py-10 rounded-3xl border border-solid border-neutral-300 w-full lg:w-[323px] mt-10 lg:mt-[245px]">
        <div className="flex justify-between items-center gap-5">
          <div className="flex flex-col">
            <div className="text-2xl font-semibold leading-5 text-black">
              Submissions
            </div>
            <div className="bg-gray max-w-[272px] min-h-[1px] mt-1" />
          </div>
          <div className="flex justify-center bg-gray-200 text-center gap-2 items-center px-2 py-1 rounded-[15px] bg-stone-50">
            <Image
              height={13}
              width={16.5}
              src="/assets/icons/users_icon.svg"
              alt="Users Icon"
            />
            <div>{datacountUser?.payload || "0"}</div>
          </div>
        </div>
        {submitdatabyTaskId?.payload?.length > 0 ? (
          <div className="flex flex-col gap-5 mt-9">
            {submitdatabyTaskId?.payload?.map((submission, index) => {
              const attachments = submission.attachment.split(",");
              return (
                <div
                  key={index}
                  className="flex flex-col rounded-2xl shadow-login_border pt-3 pb-1 px-2"
                >
                  <div className="flex gap-3 items-start">
                    <Image
                      height={37.35}
                      width={37}
                      className="rounded-full"
                      src={`${mediaUrl(submission.avatar)}`}
                      alt="Avatar"
                    />
                    <div
                      className="flex justify-between w-full"
                      onClick={() => handleExpandToggle(index)}
                    >
                      <div className="flex flex-col">
                        <div className="text-base font-semibold text-black">
                          {isManager ? (
                            <a
                              href={`/userprofile/${submission.userId}`}
                              className="hover:underline"
                            >
                              {submission.firstName} {submission.lastName}
                            </a>
                          ) : (
                            <>
                              {submission.firstName} {submission.lastName}
                            </>
                          )}
                        </div>
                        <div className="flex gap-1 mt-2 text-xs font-medium text-zinc-500">
                          <Image
                            height={14.93}
                            width={15.07}
                            src="/assets/icons/files.svg"
                            alt="Files Icon"
                          />
                          <div className="my-auto">
                            {attachments.length} files
                          </div>
                        </div>
                      </div>
                      <Image
                        height={24}
                        width={24.23}
                        src="/assets/icons/Expand_down.svg"
                        alt="Expand Icon"
                      />
                    </div>
                  </div>
                  {expandedProfile === index && (
                    <>
                      <span className="w-full h-[2px] my-2 bg-gray-200"></span>
                      {attachments.map((url, index) => (
                        <div
                          key={index}
                          className="flex gap-3.5 py-2 px-2 mt-2.5 rounded bg-zinc-100 hover:bg-gray-200"
                        >
                          <div className="flex overflow-hidden relative flex-col justify-center items-center aspect-[1.15] w-[30px]">
                            <Image
                              height={50}
                              width={50}
                              src="/assets/icons/word-document.svg"
                              alt="Document Icon"
                            />
                          </div>
                          <p className="flex-auto my-auto max-w-[165px] text-sm font-semibold leading-5 text-neutral-700 overflow-hidden truncate">
                            {url}
                          </p>
                          <div className="flex gap-px self-start">
                            <div className="shrink-0 self-start mt-5 w-px h-px bg-zinc-300" />
                            <Image
                              height={24}
                              width={24}
                              src="/assets/icons/Arhive_alt_export_light.svg"
                              alt="Export Icon"
                            />
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center my-10 mx-16 inline-table text-gray-400 text-xl">
            <p>No data file</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FormDetailTaskOwnerView;
