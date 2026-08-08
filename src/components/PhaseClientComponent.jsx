"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import Image from "next/image";
import { mediaUrl } from "@/utils/mediaUrl";
import CardAlert from "@/components/CardAlert";
import CardAlertStatus from "@/components/CardAlertStatus";
import CreateNewPhase from "@/components/CreateNewPhase";
import SharePhase from "@/components/SharePhase";
import TableReport from "@/components/TableReport";
import MemberCard from "@/components/MemberCard";
import EditPhase from "@/components/EditPhase";
import TaskSection from "./AllTaskInPhaseComponent";
import CalendarComponent from "@/components/CalendarCompont";
import { getPhaseMembersByPhaseId } from "@/service/project_detail.service";
import { getAllMembersInCompany } from "@/service/CompanyService";

const PhaseClientComponent = ({
  allproject,
  id,
  projectParam,
  getCompany,
  canManageProjectManager = false,
  onTasksLoaded,
  showPhaseCalendar = true,
}) => {
  const companyId = projectParam?.companyId;
  const projectPayload = allproject?.payload || [];

  // Active Phase State
  const [status, setStatus] = useState(projectPayload[0]?.phaseId);
  const [statusAlert, setStatusAlert] = useState(projectPayload[0]?.isPrivate);
  const [link, setLink] = useState(projectPayload[0]?.link);

  // Tab & Collapse State
  const [tapButton, setTapButton] = useState("detail");
  const [isExpanded, setIsExpanded] = useState(false);

  // Members Data
  const [members, setMembers] = useState([]);
  const [companyMembers, setCompanyMembers] = useState([]);
  const [phaseTasks, setPhaseTasks] = useState([]);

  const containerRef = useRef(null);

  // Find currently selected phase
  const currentPhase = useMemo(
    () => projectPayload.find((p) => p.phaseId === status),
    [projectPayload, status],
  );

  useEffect(() => {
    const fetchMemberData = async () => {
      try {
        const companyMembersRes = await getAllMembersInCompany(companyId);
        setCompanyMembers(companyMembersRes?.payload || []);

        if (status) {
          const phaseMembersRes = await getPhaseMembersByPhaseId(status);
          setMembers(phaseMembersRes?.payload || []);
        }
      } catch (error) {
        console.error("Failed to fetch members:", error);
      }
    };

    fetchMemberData();
  }, [status, companyId]);

  const handleScroll = (offset) => {
    containerRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  };

  const handleClickPhase = (phaseId, phaseLink, index) => {
    setStatus(phaseId);
    setLink(phaseLink);
    setStatusAlert(projectPayload[index]?.isPrivate);
  };

  return (
    <div className="space-y-8">
      {/* Top Phase Navigation & Actions Bar */}
      <div className="flex items-center justify-between gap-2 w-full">
        {/* Left Side: Create + Scroll Left + Phase List + Scroll Right */}
        <div className="flex items-center gap-2 min-w-0">
          {canManageProjectManager && (
            <CreateNewPhase
              id={id}
              companyMember={companyMembers}
              getCompany={getCompany}
            />
          )}

          {/* Scroll Left */}
          <button
            type="button"
            onClick={() => handleScroll(-120)}
            className="flex h-9 w-11 shrink-0 items-center justify-center rounded-full bg-secondary p-2 text-primary shadow-around transition hover:bg-blue-200"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 9 14"
              fill="none"
              className="stroke-primary"
            >
              <path d="M8.165 13L2.152 7L8.165 1" strokeWidth="2" />
            </svg>
          </button>

          {/* Phase Tabs List */}
          <div
            ref={containerRef}
            className="no-scrollbar flex items-center gap-2 overflow-x-auto whitespace-nowrap min-w-0"
          >
            {projectPayload.map((projectData, index) => {
              const isActive = status === projectData.phaseId;
              return (
                <button
                  key={projectData.phaseId}
                  type="button"
                  onClick={() =>
                    handleClickPhase(
                      projectData?.phaseId,
                      projectData?.link,
                      index,
                    )
                  }
                  className={`btn btn-sm flex h-[34px] shrink-0 items-center gap-1.5 rounded-full shadow-around transition ${
                    isActive
                      ? "bg-primary text-white hover:bg-blue-700"
                      : "bg-secondary text-black hover:bg-blue-200"
                  }`}
                >
                  {isActive && (
                    <img
                      src="../../../../assets/icons/onclick_phase.svg"
                      width={15}
                      height={15}
                      alt=""
                      className="shrink-0"
                    />
                  )}
                  <span>{projectData.phaseName}</span>
                </button>
              );
            })}
          </div>

          {/* Scroll Right */}
          <button
            type="button"
            onClick={() => handleScroll(120)}
            className="flex h-9 w-11 shrink-0 items-center justify-center rounded-full bg-secondary p-2 text-primary shadow-around transition hover:bg-blue-200"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 9 14"
              fill="none"
              className="stroke-primary"
            >
              <path d="M0.725 13L6.738 7L0.725 1" strokeWidth="2" />
            </svg>
          </button>
        </div>

        {/* Right Side: Share + Alert Actions */}
        <div className="flex items-center gap-2 ">
          {canManageProjectManager && currentPhase && (
            <SharePhase
              param={projectParam}
              id={currentPhase.phaseId}
              link={link}
              datamember={members}
            />
          )}

          {projectPayload.length > 0 && (
            <div className="h-9 w-9 shrink-0 flex items-center justify-center">
              <CardAlert prop="phase" id={status} />
            </div>
          )}
        </div>
      </div>

      {/* Main Content Body */}
      {currentPhase ? (
        <>
          <div className="mt-6 w-full px-6 py-7 shadow-around rounded-2xl bg-white">
            {/* Header & Status */}
            <div className="flex items-start justify-between">
              <div>
                <CardAlertStatus
                  data={currentPhase}
                  parentFunction={setStatusAlert}
                />

                <h1 className="mt-3 mb-3 text-sub_header_medium text-slate-900">
                  {currentPhase.phaseName}
                </h1>

                {/* Price Tag */}
                <div className="flex items-center text-paragraph16_medium text-emerald-500">
                  <svg
                    width="19"
                    height="20"
                    viewBox="0 0 19 20"
                    fill="none"
                    className="stroke-emerald-500"
                  >
                    <path
                      d="M9.823 4.5V15.5M12.279 7.708c0-1.265-1.099-2.292-2.456-2.292s-2.456 1.027-2.456 2.292c0 1.265 1.099 2.292 2.456 2.292s2.456 1.027 2.456 2.292c0 1.265-1.099 2.292-2.456 2.292s-2.456-1.027-2.456-2.292"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M5.73 2.06A8.34 8.34 0 0 1 9.823.833c4.521 0 8.186 4.104 8.186 9.167s-3.665 9.167-8.186 9.167c-4.521 0-8.186-4.104-8.186-9.167 0-1.669.399-3.236 1.095-4.583"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="ml-1.5">{currentPhase.price}$</span>
                </div>
              </div>

              {canManageProjectManager && (
                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-slate-100"
                >
                  <EditPhase
                    getCompany={getCompany}
                    dataProject={currentPhase}
                    projectId={id}
                    phaseData={projectPayload}
                    members={members}
                    companyMember={companyMembers}
                    statusAlert={statusAlert}
                  />
                </button>
              )}
            </div>

            {/* Tab Navigation */}
            <div
              className={`mt-6 grid gap-3 ${
                statusAlert === false
                  ? "grid-cols-2 sm:grid-cols-4"
                  : "grid-cols-2 sm:grid-cols-3"
              }`}
            >
              {[
                "detail",
                "task",
                ...(statusAlert === false ? ["report"] : []),
                "member",
              ].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTapButton(tab)}
                  className={`w-full rounded-[10px] py-3 text-paragraph14_medium capitalize shadow-around transition ${
                    tapButton === tab
                      ? "bg-secondary text-primary font-semibold"
                      : "bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content Views */}
            {tapButton === "detail" && (
              <div className="mt-8 space-y-6">
                {currentPhase?.image && (
                  <div className="w-full overflow-hidden rounded-xl">
                    <Image
                      src={mediaUrl(currentPhase.image)}
                      alt={currentPhase.phaseName || "Phase Image"}
                      width={1000}
                      height={200}
                      className="object-cover w-full"
                    />
                  </div>
                )}

                <div>
                  <p
                    className={`text-slate-800 paragraph16_regular ${
                      isExpanded ? "" : "line-clamp-2"
                    }`}
                  >
                    {currentPhase.description}
                  </p>
                  <button
                    type="button"
                    className="mt-1 text-sm font-medium text-primary hover:underline"
                    onClick={() => setIsExpanded(!isExpanded)}
                  >
                    {isExpanded ? "See less" : "See more"}
                  </button>
                </div>

                {currentPhase?.date && (
                  <p className="text-paragraph16_regular text-placeholder_color">
                    {currentPhase.date}
                  </p>
                )}
              </div>
            )}

            <div
              className={
                tapButton === "task" ? "mt-8 overflow-hidden" : "hidden"
              }
            >
              <TaskSection
                member={members}
                companyMember={companyMembers}
                companyId={companyId}
                projectParam={projectParam}
                phaseId={currentPhase.phaseId}
                canManageProjectManager={canManageProjectManager}
                onTasksLoaded={(tasks) => {
                  setPhaseTasks(tasks);
                  onTasksLoaded?.(tasks);
                }}
              />
            </div>

            {tapButton === "report" && (
              <div className="mt-8">
                <TableReport id={status} companyId={companyId} />
              </div>
            )}

            {tapButton === "member" && (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {members.map((membersData) => (
                  <MemberCard key={membersData.id} propData={membersData} />
                ))}
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="mt-32 flex justify-center items-center">
          <Image
            src="/assets/images/No_data_found.png"
            width={200}
            height={200}
            alt="No Data Found"
          />
        </div>
      )}
    </div>
  );
};

export default PhaseClientComponent;
