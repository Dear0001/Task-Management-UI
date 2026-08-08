import React from "react";
import BannerDetailTask from "@/components/BannerDetailTask";
import AttachmentCard from "@/components/AttachmentCard";
import ButtonBack from "@/components/ButtonBack";
import TaskClientComponent from "@/components/TaskClientComponent";
import {
  getTaskById,
  getcountUserInATaskSubmissionById,
  gettaskMember,
  getAllSubmitDataByTaskId,
} from "@/service/Task.Service";
import { User } from "@/action/User";
import { getAllMembersInCompany } from "@/service/CompanyService";
import {
  isCompanyOwnerRole,
  isDeveloperRole,
  isProjectManagerRole,
} from "@/utils/roleUtils";

const TaskDetail = async ({ params }) => {
  const companyId = params?.companyId;
  const taskId = params?.taskId;

  const [
    getMember,
    taskMember,
    dataTask,
    user,
    datacountUserInATask,
    submitdatabyTaskId,
  ] = await Promise.all([
    getAllMembersInCompany(companyId),
    gettaskMember(taskId),
    getTaskById(taskId),
    User(),
    getcountUserInATaskSubmissionById(taskId),
    getAllSubmitDataByTaskId(taskId),
  ]);

  console.log("TASK MEMBER :", taskMember);
  console.log("TASK DETAIL :", dataTask);
  console.log("CURRENT USER :", user);

  const attachmentsFromTask = dataTask?.payload?.attachment
    ? dataTask.payload.attachment
        .split(",")
        .map((item) => item.trim())
        .filter((item) => item !== "")
    : [];

  const attachmentsFromSubmissions = submitdatabyTaskId?.payload
    ? submitdatabyTaskId.payload.flatMap((submission) =>
        submission.attachment
          ? submission.attachment
              .split(",")
              .map((item) => item.trim())
              .filter((item) => item !== "")
          : [],
      )
    : [];

  const taskAttachmentSet = new Set(attachmentsFromTask);
  const submissionAttachmentSet = new Set(attachmentsFromSubmissions);

  const allUniqueAttachments = Array.from(
    new Set([...attachmentsFromTask, ...attachmentsFromSubmissions]),
  );

  const currentUserSubmissions = submitdatabyTaskId?.payload?.filter(
    (submission) => submission.userId === user?.payload?.userId,
  );

  const currentUserId = user?.payload?.userId;
  const isManager = getMember?.payload?.some(
    (member) =>
      member.userId === currentUserId &&
      (isProjectManagerRole(member.roleName) ||
        isCompanyOwnerRole(member.roleName)),
  );

  let role = true;

  taskMember?.payload?.forEach((member) => {
    if (member.userId === currentUserId && isDeveloperRole(member.roleName)) {
      role = false;
    }
  });

  return (
    <div className="flex flex-col lg:flex-row">
      <div className="max-w-full lg:max-w-[1343px] max-h-[978px] mx-4 lg:mx-[81px]">
        <div className="flex gap-4 justify-start text-center items-center pb-10 lg:pb-[40px] pt-8 lg:pt-[50.92px] text-sub_header_medium">
          <ButtonBack />
          <p className="font-bold text-[24px]">Detail</p>
        </div>

        <h1 className="text-primary text-[30px] font-bold">
          Read Your Task Be Careful
        </h1>

        {dataTask?.payload ? (
          <>
            <BannerDetailTask taskDetail={dataTask?.payload} user={user} />

            <div className="flex flex-col w-full lg:w-[914px] pt-[108px]">
              <label className="w-full text-lg text-label_color font-medium leading-5 text-indigo-950">
                Description
              </label>

              <p className="px-5 lg:px-9 pt-6 pb-20 mt-5 text-base leading-5 text-black bg-white rounded-xl border border-solid border-blue-500 border-opacity-30">
                {dataTask?.payload?.taskDescription ||
                  "No description available"}
              </p>
            </div>

            <div className="flex flex-col px-5 lg:px-7 pt-9 pb-20 text-[20px] font-bold text-label_colo mt-10 whitespace-nowrap bg-white rounded-3xl border border-solid border-stone-300 w-full lg:max-w-[910px] text-indigo-950">
              <div>Attachment</div>

              <div className="shrink-0 mt-4 h-px bg-neutral-100" />

              <div className="mt-[9px] flex flex-col gap-6">
                {allUniqueAttachments.length > 0 ? (
                  <>
                    {attachmentsFromTask.length > 0 && (
                      <div>
                        <div className="text-base font-semibold text-slate-900 mb-3">
                          Task attachments
                        </div>
                        <div className="flex flex-wrap gap-5">
                          {attachmentsFromTask.map((attachment, index) => (
                            <AttachmentCard
                              key={`task-${index}`}
                              attach={dataTask?.payload}
                              attachment={attachment}
                              isManager={isManager}
                              restrictedDownload={false}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {attachmentsFromSubmissions.length > 0 && (
                      <div>
                        <div className="text-base font-semibold text-slate-900 mb-3 mt-6">
                          Developer submitted files
                        </div>
                        <div className="flex flex-wrap gap-5">
                          {attachmentsFromSubmissions.map(
                            (attachment, index) => (
                              <AttachmentCard
                                key={`submission-${index}`}
                                attach={dataTask?.payload}
                                attachment={attachment}
                                isManager={isManager}
                                restrictedDownload={true}
                              />
                            ),
                          )}
                        </div>
                        {!role && (
                          <p className="mt-2 text-sm text-red-600">
                            Download restricted: only managers can download
                            developer submitted files.
                          </p>
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-gray-400 text-[16px] font-normal">
                    No attachments available
                  </p>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="mt-10 bg-white rounded-2xl p-10 border border-gray-200">
            <h2 className="text-red-500 text-[24px] font-bold">
              Task Not Found
            </h2>

            <p className="text-gray-500 mt-3">Unable to load task detail.</p>
          </div>
        )}
      </div>

      <TaskClientComponent
        roleUser={role}
        isManager={isManager}
        datacountUser={datacountUserInATask}
        taskId={taskId}
        submitdatabyTaskId={submitdatabyTaskId}
        currentUserSubmissions={currentUserSubmissions}
      />
    </div>
  );
};

export default TaskDetail;
