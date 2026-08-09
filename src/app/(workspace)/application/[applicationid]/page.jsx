import { mediaUrl } from "@/utils/mediaUrl";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { User } from "@/action/User";
import { getApplyById } from "@/service/application.Service";
import {
  getAllMembersInCompany,
  getCurrentUserRoleInCompany,
} from "@/service/CompanyService";
import ApplicationDecisionButtons from "@/components/ApplicationDecisionButtons";
import { isCompanyOwnerRole, isProjectManagerRole } from "@/utils/roleUtils";


const ApplicationDetail = async ({ params }) => {
  const applicationdata = await getApplyById(params.applicationid);
  const companyId =
    applicationdata?.companyId ??
    applicationdata?.company?.companyId ??
    applicationdata?.company?.id ??
    null;

  const currentUserRes = await User();
  const currentUserId =
    currentUserRes?.payload?.userId ??
    currentUserRes?.userId ??
    currentUserRes?.id ??
    null;

  let currentUserRoleName =
    applicationdata?.role ??
    applicationdata?.userRole ??
    applicationdata?.memberRole ??
    applicationdata?.currentUserRole ??
    null;

  if (!currentUserRoleName && companyId) {
    const currentUserRoleRes = await getCurrentUserRoleInCompany(companyId);
    currentUserRoleName =
      currentUserRoleRes?.payload?.roleName ??
      currentUserRoleRes?.payload?.role ??
      currentUserRoleRes?.roleName ??
      currentUserRoleRes?.role ??
      null;

    if (!currentUserRoleName && currentUserId) {
      const companyMembersRes = await getAllMembersInCompany(companyId);
      const currentMember = companyMembersRes?.payload?.find(
        (member) => Number(member?.userId) === Number(currentUserId),
      );
      currentUserRoleName =
        currentMember?.roleName ?? currentMember?.role ?? null;
    }
  }

  console.log("applicationdata.role", applicationdata?.role);
  console.log("currentUserRoleName", currentUserRoleName);

  const isCurrentUserOwner = isCompanyOwnerRole(currentUserRoleName);
  const isCurrentUserPM = isProjectManagerRole(currentUserRoleName);

  console.log("apdata", applicationdata);

  const renderApplyData = (applyData) => {
    return applyData.map((item, index) => {
      switch (item.type) {
        case "text":
          return (
            <div key={index} className="mb-4">
              <label className="block text-black text-paragrqph18_regular pb-3">
                {item.label}
              </label>
              <input
                type="text"
                className="mt-1 block w-full rounded-xl border-blue-300 h-[54px] shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                disabled
                placeholder={item.answer}
              />
            </div>
          );
        case "file":
          return (
            <div key={index} className="mb-4">
              <label className="block text-black text-paragrqph18_regular pb-3">
                {item.label}
              </label>
              <div className="border mt-1 block w-full rounded-xl border-blue-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50 p-4">
                <div className="flex items-center mb-2 border mt-1 rounded-xl border-blue-300 shadow-around h-[54px] px-3 justify-between">
                  <div className="flex">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="40px"
                      height="40px"
                      viewBox="0 0 20 20"
                    >
                      <g fill="currentColor">
                        <path d="M6.5 12a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zm0 3a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1z" />
                        <path
                          fill-rule="evenodd"
                          d="M11.185 1H4.5A1.5 1.5 0 0 0 3 2.5v15A1.5 1.5 0 0 0 4.5 19h11a1.5 1.5 0 0 0 1.5-1.5V7.202a1.5 1.5 0 0 0-.395-1.014l-4.314-4.702A1.5 1.5 0 0 0 11.185 1M4 2.5a.5.5 0 0 1 .5-.5h6.685a.5.5 0 0 1 .369.162l4.314 4.702a.5.5 0 0 1 .132.338V17.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5z"
                          clip-rule="evenodd"
                        />
                        <path d="M11 7h5.5a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5v-6a.5.5 0 0 1 1 0z" />
                      </g>
                    </svg>
                    {item.answer ? (
                      <a
                        href={`${mediaUrl(item.answer)}`}
                        className="underline text-blue-600 hover:text-blue-800"
                      >
                        {item.answer}
                      </a>
                    ) : (
                      <p className="pt-2 pl-4">No file attachment</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        case "date":
          return (
            <div key={index} className="mb-4">
              <label className="block text-black text-paragrqph18_regular pb-3">
                {item.label}
              </label>
              <input
                type="date"
                className="mt-1 block w-full rounded-xl border-blue-300 h-[54px] shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                disabled
                placeholder={item.answer}
              />
            </div>
          );
        case "radio":
          return (
            <div key={index} className="mb-4">
              <label className="block text-black text-paragrqph18_regular pb-3">
                {item.label}
              </label>
              <input
                type="text"
                className="mt-1 block w-full rounded-xl border-blue-300 h-[54px] shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                disabled
                placeholder={item.answer}
              />
            </div>
          );
        case "checkbox":
          return (
            <div key={index} className="mb-4">
              <label className="block text-black text-paragrqph18_regular pb-3">
                {item.label}
              </label>
              <div className="border border-blue-300 rounded-xl p-4">
                {item.options.map((option, optionIndex) => (
                  <div key={optionIndex} className="flex items-center mb-2">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={item.answer.includes(option)}
                      disabled
                    />
                    <label>{option}</label>
                  </div>
                ))}
              </div>
            </div>
          );
        default:
          return null;
      }
    });
  };

  return (
    <div className="w-full h-full pb-20">
      <div className="flex mx-4 sm:mx-5 lg:mx-5 2xl:mx-28 my-6 lg:my-10">
        <Link href={`../application`}>
          <div>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.7273 3.687C12.8176 3.59153 12.8881 3.47923 12.9349 3.3565C12.9817 3.23377 13.0039 3.10302 13.0002 2.97172C12.9965 2.84042 12.9669 2.71113 12.9133 2.59125C12.8596 2.47136 12.7828 2.36322 12.6873 2.273C12.5919 2.18279 12.4796 2.11226 12.3568 2.06544C12.2341 2.01863 12.1034 1.99644 11.9721 2.00016C11.8408 2.00387 11.7115 2.03341 11.5916 2.08709C11.4717 2.14077 11.3636 2.21753 11.2733 2.313L2.77334 11.313C2.59781 11.4987 2.5 11.7445 2.5 12C2.5 12.2555 2.59781 12.5013 2.77334 12.687L11.2733 21.688C11.363 21.7856 11.4711 21.8643 11.5914 21.9198C11.7117 21.9752 11.8419 22.0062 11.9743 22.0109C12.1067 22.0156 12.2387 21.9939 12.3626 21.9472C12.4866 21.9004 12.6 21.8295 12.6963 21.7386C12.7927 21.6476 12.8699 21.5384 12.9237 21.4173C12.9775 21.2963 13.0067 21.1657 13.0095 21.0333C13.0124 20.9008 12.989 20.7691 12.9405 20.6458C12.8921 20.5225 12.8196 20.4101 12.7273 20.315L4.87534 12L12.7273 3.687Z"
                fill="#3077FF"
              ></path>
            </svg>
          </div>
        </Link>
        <h1 className="text-sub_header_regular font-semibold  lg:mx-6 pt-1 ">
          Application Detail
        </h1>
      </div>
      <div className="flex mx-4 sm:mx-5 lg:mx-5 2xl:ms-40 my-6 lg:my-10">
        <div className="flex flex-col lg:flex-row w-full gap-6">
          <div className="w-full lg:w-[70%]">
            <div className=" w-full h-20 flex justify-between">
              <div className="flex">
                <div>
                  <Image
                    className="h-[90px] w-[90px] rounded-full"
                    src={`${mediaUrl(applicationdata?.userId?.avatar)}`}
                    alt="Profile Picture"
                    width={100}
                    height={100}
                  />
                </div>
                <div className="flex-col ml-4 ">
                  <div className="text-sub_header_medium ">
                    <p>
                      {applicationdata?.userId?.firstName}{" "}
                      {applicationdata?.userId?.lastName}
                    </p>
                  </div>
                  <div className="bg-secondary w-[150px] rounded-full p-1 text-paragraph14_medium text-primary flex justify-center mt-[9px]">
                    <p>.Application review</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-secondary text-paragraph16_regular shadow-around rounded p-1.5 flex items-center justify-center">
                  <svg
                    width="27"
                    height="28"
                    viewBox="0 0 27 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3.33203 10.77C3.33203 8.8844 3.33203 7.94159 3.91782 7.35581C4.5036 6.77002 5.44641 6.77002 7.33203 6.77002H19.327C21.2126 6.77002 22.1555 6.77002 22.7412 7.35581C23.327 7.94159 23.327 8.8844 23.327 10.77V12.4116H3.33203V10.77Z"
                      stroke="black"
                      stroke-width="1.2"
                    />
                    <rect
                      x="3.33203"
                      y="6.77002"
                      width="19.995"
                      height="16.9246"
                      rx="2"
                      stroke="black"
                      stroke-width="1.2"
                    />
                    <path
                      d="M9.99609 19.826H17.9961"
                      stroke="black"
                      stroke-width="1.2"
                      stroke-linecap="round"
                    />
                    <path
                      d="M8.88672 3.38477L8.88672 7.898"
                      stroke="black"
                      stroke-width="1.2"
                      stroke-linecap="round"
                    />
                    <path
                      d="M17.7734 3.38477L17.7734 7.898"
                      stroke="black"
                      stroke-width="1.2"
                      stroke-linecap="round"
                    />
                  </svg>
                  <p className="ps-2">
                    {applicationdata?.createdAt?.split("T")[0]}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <ApplicationDecisionButtons
                applyId={params.applicationid}
                status={applicationdata?.status}
                role={applicationdata?.role ?? currentUserRoleName}
                viewCondition={applicationdata?.viewCondition}
                isCompanyOwner={isCurrentUserOwner}
                isProjectManager={isCurrentUserPM}
              />
            </div>

            {/* form  */}
            <div className="w-full">
              <div className="bg-white shadow-around px-6 py-4 rounded-t-2xl w-full mt-10 ">
                <h2 className="text-header font-bold text-primary mb-4 py-3">
                  Apply Form
                </h2>
                <p className=" text-paragraph16_regular text-gray-500">
                  Kindly fill out the application form for the job position,
                  ensuring to provide thorough and detailed information in the
                  designated space below.
                </p>
              </div>
              <hr className="border-t-1 border-blue-300" />
              <div className="bg-white shadow-around p-6 rounded-b-2xl w-full mt-0">
                <form>
                  <div className="mb-4">
                    <label
                      htmlFor="first-name"
                      className="block text-black text-paragrqph18_regular pb-3"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      id="first-name"
                      className="mt-1 block w-full rounded-xl border-blue-300 h-[54px] shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                      disabled
                      placeholder={applicationdata?.userId?.firstName}
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="last-name"
                      className="block text-black text-paragrqph18_regular pb-3"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="last-name"
                      className="mt-1 block w-full rounded-xl border-blue-300 h-[54px] shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                      disabled
                      placeholder={applicationdata?.userId?.lastName}
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="gender"
                      className="block text-black text-paragrqph18_regular pb-3"
                    >
                      Gender
                    </label>
                    <input
                      type="text"
                      id="gender"
                      className="mt-1 block w-full rounded-xl border-blue-300 h-[54px] shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                      disabled
                      placeholder={applicationdata?.userId?.gender}
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="email"
                      className="block text-black text-paragrqph18_regular pb-3"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="mt-1 block w-full rounded-xl border-blue-300 h-[54px] shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                      disabled
                      placeholder={applicationdata?.userId?.email}
                    />
                  </div>
                  {applicationdata?.applyData &&
                    renderApplyData(applicationdata?.applyData)}
                </form>
              </div>
            </div>

            {/* form */}
          </div>
          <div className="w-full lg:w-[30%]">
            <div className="w-full max-w-[220px] mx-auto lg:mx-0 lg:ml-10">
              <Image
                src="/assets/images/application_detail.png"
                alt="Application Detail"
                width={300}
                height={200}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetail;
