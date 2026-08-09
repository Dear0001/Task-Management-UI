"use client";
import React, { useState } from "react";
import Link from "next/link";
import RemoveProject from "@/components/RemoveProject";

const ProjectCard = ({
  project,
  companyId,
  members,
  setProjectParent,
  isCompanyAdmin,
}) => {
  console.log(members, " company member");
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    if (!isNaN(date.getTime())) {
      const formattedDate = `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
      return formattedDate;
    } else {
      return "Invalid Date";
    }
  };
  const formattedDate = formatDate(project.createdAt);

  const normalizeCompanyId = (id) => {
    if (!id || id === "undefined" || id === "null") return undefined;
    return id;
  };

  const effectiveCompanyId =
    normalizeCompanyId(companyId) || normalizeCompanyId(project?.companyId);

  return (
    <>
      <div className="relative w-full py-5 border border-black border-opacity-10 px-5 rounded-radius flex items-center cursor-pointer">
        {/* RemoveProject positioned in the top-right corner */}
        {/* Only render RemoveProject if user is a Company Admin */}
        {isCompanyAdmin && (
          <div className="absolute top-0 right-10 text-gray_slate z-40">
            <RemoveProject
              members={members}
              projectId={project?.projectId}
              user={project?.projectId}
            />
          </div>
        )}
        <Link
          href={`/company/company-detail/${effectiveCompanyId}/project-detail/${project?.projectId}`}
          className="absolute inset-0 z-20"
          aria-label={`View project ${project.projectName}`}
        />

        <div className="relative z-10 flex w-full items-center">
          {/* SVG Container */}
          <div className="rounded-md lg:w-[55px] 2xl:w-[70px] 2xl:h-[65px] lg:h-[53px] bg-primary p-2 text-white flex justify-center items-center flex-shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="2em"
              height="2em"
              viewBox="0 0 16 16"
            >
              <path
                fill="currentColor"
                d="M1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0M1.5 1.75v12.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25H1.75a.25.25 0 0 0-.25.25M11.75 3a.75.75 0 0 1 .75.75v7.5a.75.75 0 0 1-1.5 0v-7.5a.75.75 0 0 1 .75-.75m-8.25.75a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0ZM8 3a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 3"
              />
            </svg>
          </div>

          {/* Text Container */}
          <div className="flex flex-col justify-center px-4 pr-12 min-w-0">
            <h3 className="lg:text-paragraph16_medium 2xl:text-paragrqph18_regular leading-tight">
              {project.projectName}
            </h3>
            <p className="text-gray-400 line-clamp-1 lg:text-paragraph14_regular 2xl:text-paragraph16_regular leading-snug">
              {project.description}
            </p>
          </div>
        </div>

        {/* Date Badge */}
        <div className="absolute bottom-2 right-3 flex items-center gap-1.5 text-xs text-gray-400 pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 shrink-0"
            viewBox="0 0 256 256"
          >
            <path
              fill="currentColor"
              d="M208 34h-26V24a6 6 0 0 0-12 0v10H86V24a6 6 0 0 0-12 0v10H48a14 14 0 0 0-14 14v160a14 14 0 0 0 14 14h160a14 14 0 0 0 14-14V48a14 14 0 0 0-14-14M48 46h26v10a6 6 0 0 0 12 0V46h84v10a6 6 0 0 0 12 0V46h26a2 2 0 0 1 2 2v34H46V48a2 2 0 0 1 2-2m160 164H48a2 2 0 0 1-2-2V94h164v114a2 2 0 0 1-2 2m-98-90v64a6 6 0 0 1-12 0v-54.29l-7.32 3.66a6 6 0 1 1-5.36-10.74l16-8A6 6 0 0 1 110 120m59.57 29.25L148 178h20a6 6 0 0 1 0 12h-32a6 6 0 0 1-4.8-9.6L160 142a10 10 0 1 0-16.65-11a6 6 0 1 1-10.35-6a22 22 0 1 1 36.62 24.26Z"
            />
          </svg>
          <span>{formattedDate}</span>
        </div>
      </div>
    </>
  );
};

export default ProjectCard;
