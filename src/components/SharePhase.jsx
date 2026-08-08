"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import {
  handleRemoveMemberfromPhaseAction,
  assignRoleToUserInPhaseAction,
} from "@/action/phaseAction";
import { getAPhaseByPhaseId } from "@/service/project_detail.service";
import { nextURL } from "@/utils/constants";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";

export default function SharePhase({ id, link, datamember, param }) {
  const [isCopied, setIsCopied] = useState(false);
  const [phase, setPhase] = useState();
  const [userId, setUserId] = useState([]);

  useEffect(() => {
    const fetchPhase = async () => {
      try {
        const result = await getAPhaseByPhaseId(id);
        setPhase(result?.payload);
      } catch (error) {
        console.error("Failed to fetch tasks:", error);
      }
    };

    fetchPhase();
  }, [id]);
  useEffect(() => {
    if (isCopied) {
      const timer = setTimeout(() => {
        setIsCopied(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isCopied]);

  const handleCopyClick = () => {
    navigator.clipboard
      .writeText(
        `${nextURL}company/company-detail/${param?.companyId}/project-detail/join/${link}`,
      )
      .then(() => {
        setIsCopied(true);
      })
      .catch(() => {
        console.error("Failed to copy the link");
      });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await handleRemoveMemberfromPhaseAction(id, userId);
      toast.success("Member removed successfully!");
    } catch (error) {
      toast.error("Failed to remove member");
      console.error("Failed to remove member:", error);
    }
  };

  const PHASE_LEAD_ROLE_ID = 3;

  const handleOnclickMember = async (e, memberId) => {
    if (e.target.value === "remove") {
      setUserId((prevUserIds) => {
        if (prevUserIds.includes(memberId)) {
          return prevUserIds.filter((id) => id !== memberId);
        } else {
          return [...prevUserIds, memberId];
        }
      });
    } else if (e.target.value === "phase_lead") {
      try {
        await assignRoleToUserInPhaseAction(id, memberId, PHASE_LEAD_ROLE_ID);
        toast.success("Member promoted to Phase Lead.");
      } catch (error) {
        toast.error("Failed to assign role");
        console.error("Failed to assign role:", error);
      }
    }
  };

  return (
    <>
      <button
        className=" bg-secondary shadow-around outline-none w-9 h-9 rounded-[8px] flex justify-center items-center hover:bg-blue-200 hover:border-secondary"
        onClick={() => document.getElementById(`sharePhase${id}`).showModal()}
      >
        <div className=" h-full w-full ">
          <svg
            width="37"
            height="36"
            viewBox="0 0 37 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19.1544 20.5H17.4923C16.129 20.4994 14.7915 20.9471 13.6244 21.7949C12.4573 22.6427 11.5049 23.8582 10.8703 25.31C10.8525 25.0405 10.8436 24.7703 10.8438 24.5C10.8438 18.977 14.5644 14.5 19.1544 14.5V9L27.8807 17.5L19.1544 26V20.5ZM17.4923 18.5H20.8166V21.808L25.2387 17.5L20.8166 13.192V16.5H19.1544C18.1989 16.4988 17.2543 16.7461 16.3855 17.2249C15.5167 17.7037 14.7441 18.4026 14.1207 19.274C15.1938 18.7619 16.3379 18.4992 17.4923 18.5Z"
              fill="#3D7EDF"
            />
          </svg>
        </div>
      </button>
      <dialog id={`sharePhase${id}`} className="modal">
        <div className="modal-box h-fit no-scrollbar relative max-w-[600px] ">
          <div className=" bg-white h-[720px] top-16 rounded-radius border-none overflow-hidden no-scrollbar">
            <div className="flex justify-between">
              <div className="left-[20px] mt-5 mx-5 relative">
                <h1 className="font-bold text-primary text-sub_header_regular">
                  Share Your Phase
                </h1>
                <p className="text-gray_slate w-[350px] top-[26px] relative">
                  You’ve created a new phase invite your team to review
                  collaborate on this phase.
                </p>
              </div>
              <div className="mt-5 w-52 h-[97px] ">
                <img src="../assets/images/SharePhase.svg" alt="" />
              </div>
            </div>

            <div className="mx-5">
              <h1 className="font-bold text-paragraph16_regular pt-12 pl-[20px]">
                Phase link
              </h1>
              <div className="mb-4 w-[470px] h-[54px] mx-4 mt-5 ">
                <input
                  id="course-url"
                  type="text"
                  className="col-span-6 bg-white border-primary border border-opacity-30  text-gray-500 text-sm rounded-lg pr-10 focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  defaultValue={`${nextURL}company/company-detail/${param?.companyId}/project-detail/join/${link}`}
                  disabled
                />

                <button
                  onClick={handleCopyClick}
                  className="absolute end-2 top-[250px] -translate-y-1/2 text-gray-500 dark:text-gray-400 dark:hover:bg-gray-800 rounded-lg right-14 p-7 inline-flex items-center justify-center"
                >
                  {!isCopied ? (
                    <span id="default-icon-course-url">
                      <svg
                        width="21"
                        height="22"
                        viewBox="0 0 21 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7.875 7.875V5.425C7.875 4.445 7.875 3.955 8.06575 3.5805C8.23375 3.25063 8.50063 2.98375 8.8305 2.81575C9.205 2.625 9.695 2.625 10.675 2.625H15.575C16.555 2.625 17.045 2.625 17.4195 2.81575C17.7488 2.98353 18.0165 3.25123 18.1842 3.5805C18.375 3.955 18.375 4.445 18.375 5.425V10.325C18.375 11.305 18.375 11.795 18.1842 12.1695C18.0164 12.4987 17.7487 12.7664 17.4195 12.9342C17.045 13.125 16.555 13.125 15.5776 13.125H13.125M7.875 7.875H5.425C4.445 7.875 3.955 7.875 3.5805 8.06575C3.2512 8.23348 2.98348 8.5012 2.81575 8.8305C2.625 9.205 2.625 9.695 2.625 10.675V15.575C2.625 16.555 2.625 17.045 2.81575 17.4195C2.98353 17.7488 3.25123 18.0165 3.5805 18.1842C3.95412 18.375 4.44412 18.375 5.42238 18.375H10.3285C11.3059 18.375 11.795 18.375 12.1695 18.1842C12.4988 18.0165 12.7665 17.7488 12.9342 17.4195C13.125 17.045 13.125 16.5559 13.125 15.5776V13.125M7.875 7.875H10.325C11.305 7.875 11.795 7.875 12.1695 8.06575C12.4988 8.23353 12.7665 8.50123 12.9342 8.8305C13.125 9.20412 13.125 9.69412 13.125 10.6724V13.125"
                          stroke="#797474"
                          strokeOpacity="0.75"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  ) : (
                    <span
                      id="success-icon-course-url"
                      className="flex items-center bg- "
                    >
                      <svg
                        className="w-3.5 h-3.5 text-blue-700 dark:text-blue-500 bg-none"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 16 12"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M1 5.917 5.724 10.5 15 1.5"
                        />
                      </svg>
                    </span>
                  )}
                </button>
                <div
                  id="tooltip-url-shortener"
                  role="tooltip"
                  className="absolute z-10 invisible inline-block px-3 py-2 text-sm font-medium text-white transition-opacity duration-300 bg-gray-900 rounded-lg shadow-sm opacity-0 tooltip dark:bg-gray-700"
                >
                  <span id="default-tooltip-message">Copy link</span>
                  <span id="success-tooltip-message" className="hidden">
                    Copied!
                  </span>
                  <div className="tooltip-arrow" data-popper-arrow></div>
                </div>
              </div>
            </div>
            <hr className="relative w-[470px] mx-9 mb-5 border" />
            <h1 className="font-bold text-paragrqph16_regular mt-5 mx-9 mb-4">
              In this phase
            </h1>

            <form action="" onSubmit={handleSubmit}>
              <div className="border pt-3 border-primary no-scrollbar border-opacity-30 mx-9 overflow-auto overflow-x- rounded-radius w-[470px] h-[295px] top-2 relative">
                {datamember.map((member) => (
                  <div
                    key={member?.userId}
                    className="flex justify-between px-4 py-2 w-full items-center"
                  >
                    <div className="flex items-center">
                      <div className="avatar">
                        <div className="w-full h-[47px] rounded-full mr-3">
                          <Image
                            width={45}
                            height={45}
                            src={
                              member?.profileImage === null
                                ? member?.gender === "male"
                                  ? "/assets/images/default_profile_male.svg"
                                  : "/assets/images/default_profile_female.svg"
                                : `${mediaUrl(member?.profileImage)}`
                            }
                            alt="Profile"
                          ></Image>
                        </div>
                      </div>
                      <div>
                        <h1 className="font-bold text-paragraph14_regular">
                          {member?.firstName} {member?.lastName}
                        </h1>
                        <p className="text-gray_slate text-paragraph14_regular">
                          {member?.email}
                        </p>
                      </div>
                    </div>
                    <div className="pl-9 inline-flex">
                      <select
                        defaultValue=""
                        onChange={(e) => handleOnclickMember(e, member?.userId)}
                        className="border border-gray-300 rounded-radius text-gray-600 w-32 text-sm h-9 pl-4 pr-10 bg-white hover:border-gray-400 focus:outline-none appearance-none"
                      >
                        <option value="" disabled>
                          Actions
                        </option>
                        <option value="phase_lead">Make Phase Lead</option>
                        <option className="text-red-600" value="remove">
                          Remove
                        </option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-2 relative mt-9 mx-12">
                <div className="modal-action m-0">
                  <button
                    onClick={() =>
                      document.getElementById(`sharePhase${id}`).close()
                    }
                    type="reset"
                    className="py-3 px-6 rounded-radius bg-white border border-primary border-opacity-30 text-gray_slate text-paragraph14_medium hover:bg-white"
                  >
                    Cancel
                  </button>
                </div>

                <input
                  className="bg-primary hover:bg-blue-500 text-white font-bold border hover:cursor-pointer text-paragraph14_medium px-8 py-3 rounded-radius"
                  onClick={() =>
                    document.getElementById(`sharePhase${id}`).close()
                  }
                  type="submit"
                  value="Save"
                />
              </div>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}
