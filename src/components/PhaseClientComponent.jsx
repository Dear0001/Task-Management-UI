"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import CardAlert from "@/components/CardAlert";
import CardAlertStatus from "@/components/CardAlertStatus";
import CreateNewPhase from "@/components/CreateNewPhase";
import SharePhase from "@/components/SharePhase";
import TableReport from "@/components/TableReport";
import MemberCard from "@/components/MemberCard";
import EditPhase from "@/components/EditPhase";
import TaskSection from "./AllTaskInPhaseComponent";
import CreateTask from "@/components/CreateTask";
import { getPhaseMembersByPhaseId } from "@/service/project_detail.service";
import { getAllMembersInCompany } from "@/service/CompanyService";

const PhaseClientComponent = ({ allproject, id, projectParam ,getCompany, canManageProjectManager = false }) => {
  const companyId = projectParam.companyId;
  console.log("company Id",companyId)
  console.log("c  allproject", allproject?.payload);
  const [statusAlert, setStatusAlert] = useState(
    allproject?.payload ? allproject.payload[0]?.isPrivate : undefined
  );
  const [status, setStatus] = useState(
    allproject?.payload ? allproject.payload[0]?.phaseId : undefined
  );
  const [link, setLink] = useState(
    allproject?.payload ? allproject.payload[0]?.link : undefined
  );

  const [tapButton, setTapButton] = useState("detail");
  const [isExpanded, setIsExpanded] = useState(false);
  const [member, setMember] = useState([]);
  const [companyMember, memberInCompany] = useState([]);
  let phase = "phase";

  console.log("status ====", statusAlert);
  console.log("yoyo",companyId)
  useEffect(() => {
    const fetchMember = async () => {
      try {
        const getAllMemberInCompany = await getAllMembersInCompany(companyId);
        console.log('memberincompany',getAllMemberInCompany);
        memberInCompany(getAllMemberInCompany?.payload);
        if (!status) return;
        const result = await getPhaseMembersByPhaseId(status);
        console.log(" PhaseIiii", result);
        setMember(result?.payload);
      } catch (error) {
        console.error("Failed to fetch tasks:", error);
      }
    };
    fetchMember();
  }, [status, companyId]);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const handleTapButton = (TapinPhase) => {
    setTapButton(TapinPhase);
  };

  const handleClickPhase = (phaseId, link, index) => {
    setStatusAlert(allproject?.payload[index]?.isPrivate);
    setStatus(phaseId);
    setLink(link);
  };
  const containerRef = useRef(null);

  const handleScrollLeft = () => {
    containerRef.current.scrollBy({ left: -120, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    containerRef.current.scrollBy({ left: 120, behavior: "smooth" });
  };

  function getDataFromChild(chilData) {
    setStatusAlert(chilData);
  }
  const data = allproject?.payload;

  return (
    <div>
      <div>
        <div className="flex">
          {canManageProjectManager ? (
            <CreateNewPhase id={id} companyMember={companyMember} getCompany={getCompany} />
          ) : null}
          <button
            className="p-2 hover:bg-blue-200 shadow-around bg-secondary rounded-full w-11 h-9 flex items-center justify-center text-primary mx-2"
            onClick={handleScrollLeft}
          >
            <svg
              width="9"
              height="14"
              viewBox="0 0 9 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.16537 13L2.15234 7L8.16537 1"
                stroke="#3D7EDF"
                strokeWidth="2"
              />
            </svg>
            <svg
              width="9"
              height="14"
              viewBox="0 0 9 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.16537 13L2.15234 7L8.16537 1"
                stroke="#3D7EDF"
                strokeWidth="2"
              />
            </svg>
          </button>
          <div
            ref={containerRef}
            className="w-full flex items-center space-x-5 overflow-y-hidden overflow-x-scroll no-scrollbar px-2"
          >
            {allproject?.payload?.map((projectData, index) => (
              <button
                key={projectData.phaseId}
                onClick={() =>
                  handleClickPhase(projectData?.phaseId, projectData?.link, index)
                }
                className={`btn ${
                  status === projectData.phaseId
                    ? "bg-primary hover:bg-blue-700 text-white"
                    : "bg-secondary hover:bg-blue-200 text-black"
                } shadow-around rounded-full btn-sm h-[34px]`}
              >
                {status === projectData.phaseId && (
                  <img
                    src="../../../../assets/icons/onclick_phase.svg"
                    width={15}
                    height={15}
                    alt=""
                  />
                )}
                {projectData.phaseName}
              </button>
            ))}
          </div>

          <button
            className="p-2 hover:bg-blue-200 transition bg-secondary rounded-full w-11 h-9 flex items-center outline-none shadow-around justify-center text-primary mx-2"
            onClick={handleScrollRight}
          >
            <svg
              width="9"
              height="14"
              viewBox="0 0 9 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.725251 13L6.73828 7L0.725252 1"
                stroke="#3D7EDF"
                strokeWidth="2"
              />
            </svg>
            <svg
              width="9"
              height="14"
              viewBox="0 0 9 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.725251 13L6.73828 7L0.725252 1"
                stroke="#3D7EDF"
                strokeWidth="2"
              />
            </svg>
          </button>
          <div className="mx-1">
            {canManageProjectManager
              ? data
                  ?.filter((data) => data?.phaseId === status)
                  ?.map((data) => (
                    <SharePhase
                      param={projectParam}
                      id={data.phaseId}
                      link={link}
                      datamember={member}
                    />
                  ))
              : null}
          </div>
          <div className="mx-1 w-9 h-9">
            {allproject?.payload?.length>0? (
              <CardAlert prop={phase} id={status} />

            ): ""}
          </div>
        </div>
        {/* Contents */}
        {allproject?.payload?.length>0 ? 
        (
          allproject?.payload?.map(
          (dataProject) =>
            dataProject.phaseId === status && (
              <div
                className="w-full mt-[25px] px-[24px] py-[29px] shadow-around"
                key={dataProject.phaseId}
              >
                {/* status */}
                <div className="flex justify-between">
                  <div>
                    <CardAlertStatus
                      data={dataProject}
                      parentFunction={getDataFromChild}
                    />
                    <h1 className="text-sub_header_medium mt-[11px] mb-[14px]">
                      {dataProject.phaseName}
                    </h1>
                    <div className="text-paragraph16_medium flex">
                      <svg
                        width="19"
                        height="20"
                        viewBox="0 0 19 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9.82303 4.5V15.5M12.2789 7.70833C12.2789 6.44333 11.1795 5.41667 9.82303 5.41667C8.46659 5.41667 7.36719 6.44333 7.36719 7.70833C7.36719 8.97333 8.46659 10 9.82303 10C11.1795 10 12.2789 11.0267 12.2789 12.2917C12.2789 13.5567 11.1795 14.5833 9.82303 14.5833C8.46659 14.5833 7.36719 13.5567 7.36719 12.2917"
                          stroke="#3DDF7E"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M5.72979 2.05982C6.97369 1.25398 8.38579 0.830844 9.82286 0.833324C14.3441 0.833324 18.009 4.93724 18.009 9.99999C18.009 15.0627 14.3441 19.1667 9.82286 19.1667C5.30166 19.1667 1.63672 15.0627 1.63672 9.99999C1.63672 8.33074 2.03538 6.76416 2.73202 5.41666"
                          stroke="#3DDF7E"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                      <p className="ml-[5px]">{dataProject.price}$</p>
                    </div>
                  </div>
                  {canManageProjectManager ? (
                    <button className="hover:bg-gray-200 w-10 h-10 rounded-full flex justify-center items-center">
                      <EditPhase
                        getCompany={getCompany}
                        dataProject={dataProject}
                        projectId={id}
                        phaseData={allproject?.payload}
                        members={member}
                        companyMember={companyMember}
                        statusAlert={statusAlert}
                      />
                    </button>
                  ) : null}
                </div>
                {/* Tab Button */}
                <div
                  className={`grid ${
                    statusAlert === false ? "grid-cols-4" : " grid-cols-3"
                  }  mt-[25px] gap-[25px]`}
                >
                  <button
                    onClick={() => handleTapButton("detail")}
                    className={`w-full text-paragraph14_medium py-[13px] shadow-around rounded-[10px] ${
                      tapButton === "detail"
                        ? "bg-secondary text-primary"
                        : "bg-white"
                    }`}
                  >
                    Detail
                  </button>
                  <button
                    onClick={() => handleTapButton("task")}
                    className={`w-full text-paragraph14_medium py-[13px] shadow-around rounded-[10px] ${
                      tapButton === "task"
                        ? " bg-secondary text-primary"
                        : " bg-white"
                    }`}
                  >
                    Task
                  </button>
                  {statusAlert === false && (
                    <button
                      onClick={() => handleTapButton("report")}
                      className={`w-full text-paragraph14_medium py-[13px] shadow-around rounded-[10px] ${
                        tapButton === "report"
                          ? " bg-secondary text-primary"
                          : " bg-white"
                      }`}
                    >
                      Report
                    </button>
                  )}
                  <button
                    onClick={() => handleTapButton("member")}
                    className={`w-full text-paragraph14_medium py-[13px] shadow-around rounded-[10px] ${
                      tapButton === "member"
                        ? "bg-secondary text-primary"
                        : "bg-white"
                    }`}
                  >
                    Member
                  </button>
                </div>
                {/* Image and content */}
                {tapButton === "detail" && (
                  <div>
                    <div className="w-full mt-[43px]">
                      <div className="w-full mb-[14px]">
                        {dataProject?.image ? (
                          <Image
                            src={`${mediaUrl(dataProject.image)}`}
                            width={1000}
                            height={200}
                          />
                        ) : (
                          <div className="hidden"></div>
                        )}
                      </div>
                      <div>
                        <p
                          className={`paragraph16_regular text-black ${
                            isExpanded ? "" : "line-clamp-2"
                          }`}
                        >
                          {dataProject.description}
                        </p>
                        <button className="text-primary" onClick={handleToggle}>
                          {isExpanded ? "See less" : "See more"}
                        </button>
                      </div>
                    </div>
                    {/* Attachment */}
                    <div className="mt-[26px]">
                      <p className="text-paragraph16_regular mt-[14px] text-placeholder_color">
                        {dataProject.date}
                      </p>
                    </div>
                  </div>
                )}
                {tapButton === "task" && (
                  <>
                   <TaskSection
                    member={member}
                    companyMember={companyMember}
                    companyId={companyId}
                    projectParam={projectParam}
                    phaseId={dataProject.phaseId}
                    canManageProjectManager={canManageProjectManager}
                  />
                  </>
                )}
                {tapButton === "report" && (
                  <div className="mt-[43px]">
                    <TableReport id={status} companyId={companyId} />
                  </div>
                )}
                {tapButton === "member" && (
                  <div className="mt-[43px] ">
                    <div className="grid grid-cols-3 w-full gap-7">
                      {member.map((membersData) => (
                        <MemberCard
                          key={membersData.id}
                          propData={membersData}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
        )
        )
        :
         (<div className="flex justify-center items-center mt-[200px]">
          <Image src={"/assets/images/No_data_found.png"} width={200} height={200}></Image>
         </div>)}
        
      </div>
    </div>
  );
};

export default PhaseClientComponent;
