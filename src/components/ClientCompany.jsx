"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import React, { useMemo, useState } from "react";
import TableApplicationInEachCompany from "./TableApplicationInEachCompany";
import ProjectCard from "./ProjectCard";

const ClientCompany = ({
  projectData,
  companyData,
  paramsCompany,
  isCompanyAdmin,
  isProjectManager,
  application,
  members,
}) => {
  const [toggleState, setToggleState] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [projectSearch, setProjectSearch] = useState("");
  const safeMembers = Array.isArray(members) ? members : [];

  const normalizeCompanyId = (id) => {
    if (!id || id === "undefined" || id === "null") return undefined;
    return id;
  };

  const companyId = normalizeCompanyId(
    companyData?.companyId || paramsCompany?.companyId,
  );

  const filteredProjects = useMemo(() => {
    const query = projectSearch.trim().toLowerCase();
    return (projectData || []).filter((project) =>
      project?.projectName?.toLowerCase().includes(query),
    );
  }, [projectData, projectSearch]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleProjectSearch = (event) => {
    setProjectSearch(event.target.value);
  };

  const projectCount = filteredProjects.length;
  const canViewApplications = isCompanyAdmin || isProjectManager;

  return (
    <>
      <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-6 xl:grid xl:grid-rows-[2fr_0.7fr] xl:items-start">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">
              Workspace overview
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Projects and applications for this company.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setToggleState(1)}
              className={`rounded-full px-5 py-3 text-sm font-semibold transition ${toggleState === 1 ? "bg-primary text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
            >
              Project
            </button>
            {canViewApplications && (
              <button
                type="button"
                onClick={() => setToggleState(2)}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${toggleState === 2 ? "bg-primary text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
              >
                Application
              </button>
            )}
          </div>
        </div>

        {toggleState === 1 && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              {/* Search Input Container */}
              <div className="relative w-full md:flex-1">
                {/* Search Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 pointer-events-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>

                {/* Input Field */}
                <input
                  type="text"
                  value={projectSearch}
                  onChange={handleProjectSearch}
                  placeholder="Search project name..."
                  className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-11 pr-5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Search Button */}
              <button
                type="button"
                className="h-11 rounded-full bg-primary px-6 text-sm font-semibold text-white transition hover:bg-blue-600 active:scale-95 shrink-0"
              >
                Search
              </button>
            </div>

            <div className="space-y-4">
              {projectCount > 0 ? (
                filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.projectId}
                    project={project}
                    companyId={companyId}
                    members={safeMembers}
                    isCompanyAdmin={isCompanyAdmin}
                  />
                ))
              ) : (
                <div className="rounded-[28px] border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-sm text-slate-500">
                  No projects found.
                </div>
              )}
            </div>
          </div>
        )}

        {toggleState === 2 && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              {/* Search Input Container */}
              <div className="relative w-full md:flex-1">
                {/* Search Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 pointer-events-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                {/* Input Field */}
                <input
                  type="text"
                  placeholder="Search application name"
                  className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-11 pr-5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20"
                  value={searchTerm}
                  onChange={handleSearchChange}
                />
              </div>

              {/* Search Button */}
              <button
                type="button"
                className="h-11 rounded-full bg-primary px-6 text-sm font-semibold text-white transition hover:bg-blue-600 active:scale-95 shrink-0"
              >
                Search
              </button>
            </div>
            <TableApplicationInEachCompany
              application={application}
              searchTerm={searchTerm}
            />
          </div>
        )}
      </section>
    </>
  );
};

export default ClientCompany;
