import { User } from "@/action/User";
import ClientCompany from "@/components/ClientCompany";
import ButtonBack from "@/components/ButtonBack";
import CreateProject from "@/components/CreateProject";
import CreateRecruitmentForm from "@/components/CreateRecruitmentForm";
import EditCompany from "@/components/EditCompany";
import {
  getAllMembersInCompany,
  getCompanyById,
  getCurrentUserRoleInCompany,
} from "@/service/CompanyService";
import { getAllProject } from "@/service/project.service";
import { getApplyByCompanyId } from "@/service/apply.service";
import { isCompanyAdminRole, isProjectManagerRole } from "@/utils/roleUtils";
import CompanyCodeCard from "@/components/CompanyCodeCard";
import AllMembersCard from "@/components/AllMembersCard";

export default async function page({ params }) {
  const IdCompany = params?.companyId;
  const getCompany = await getCompanyById(IdCompany);
  const getMember = await getAllMembersInCompany(IdCompany);
  const currentUserRoleRes = await getCurrentUserRoleInCompany(IdCompany);
  const response = await getAllProject(IdCompany);
  const userGetFromToken = await User();
  const currentUserId = userGetFromToken?.payload?.userId;
  const dataApp = await getApplyByCompanyId(IdCompany);

  const currentUserRolePayload =
    currentUserRoleRes?.payload ?? currentUserRoleRes;
  const currentUserRoleName =
    currentUserRolePayload?.roleName ??
    currentUserRolePayload?.role ??
    currentUserRolePayload;

  let isCompanyAdmin = isCompanyAdminRole(currentUserRoleName);
  let isProjectManager = isProjectManagerRole(currentUserRoleName);

  if (!isCompanyAdmin && !isProjectManager) {
    getMember?.payload?.forEach((member) => {
      if (Number(member?.userId) === Number(currentUserId)) {
        const memberRoleName = member?.roleName ?? member?.role;
        if (isCompanyAdminRole(memberRoleName)) isCompanyAdmin = true;
        if (isProjectManagerRole(memberRoleName)) isProjectManager = true;
      }
    });
  }

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffTime = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
      if (diffHours === 0) {
        const diffMinutes = Math.floor(diffTime / (1000 * 60));
        if (diffMinutes < 1) return "Just now";
        return `${diffMinutes} minute${diffMinutes > 1 ? "s" : ""} ago`;
      }
      return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    } else if (diffDays === 1) {
      return "1 day ago";
    } else if (diffDays <= 7) {
      return `${diffDays} days ago`;
    } else if (diffDays <= 30) {
      const weeks = Math.floor(diffDays / 7);
      return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
    } else {
      const options = {
        year: "numeric",
        month: "long",
        day: "numeric",
      };
      return `Since ${date.toLocaleDateString(undefined, options)}`;
    }
  };

  const formattedCreatedAt = formatDate(getCompany?.payload?.createdAt);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <div className="mx-4 my-6 sm:mx-6 lg:mx-10 lg:my-10 xl:mx-20">
        {/* Back Button / Header */}
        <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <ButtonBack />
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Company
              </p>
            </div>
          </div>
        </section>

        {/* MAIN LAYOUT: responsive 2-column grid */}
        <div className="mt-6 flex flex-col gap-6 xl:grid xl:grid-cols-[2fr_0.7fr] xl:items-start">
          {/* LEFT COLUMN: Hero card and workspace overview */}
          <div className="flex flex-col gap-6">
            {/* SECTION 1: Company Hero Card */}
            <section className="w-full rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
                <div>
                  <p className="text-base font-medium text-slate-500">
                    Created {formattedCreatedAt}
                  </p>
                  <h2 className="mt-4 text-2xl font-semibold text-slate-950">
                    Welcome!
                  </h2>
                  <h1 className="mt-2 text-3xl font-semibold text-slate-950">
                    {getCompany?.payload?.companyName}
                  </h1>
                  <p className="mt-4 max-w-2xl text-slate-600">
                    Manage your company, projects, and recruitment from one
                    polished dashboard. Keep everything organized and visible
                    with fast access to company members and applications.
                  </p>
                  <div className="mt-6 flex gap-3">
                    {isCompanyAdmin && (
                      <CreateProject
                        members={getMember?.payload}
                        companyId={IdCompany}
                        currentUserId={currentUserId}
                      />
                    )}
                    {(isCompanyAdmin || isProjectManager) && (
                      <CreateRecruitmentForm getCompany={getCompany} />
                    )}
                  </div>
                </div>
                <div className="relative min-h-[280px] overflow-hidden rounded-[28px] bg-slate-100 p-4 shadow-sm">
                  {isCompanyAdmin && (
                    <div className="absolute top-3 right-3 z-10">
                      <EditCompany companyId={getCompany?.payload?.companyId} />
                    </div>
                  )}
                  <img
                    src="/assets/images/profileCompany.svg"
                    alt="Company illustration"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </section>
            {/* SECTION 3: Workspace Overview (ClientCompany) */}
            <ClientCompany
              projectData={response?.payload}
              members={getMember?.payload}
              companyData={getCompany?.payload}
              paramsCompany={params}
              isCompanyAdmin={isCompanyAdmin}
              isProjectManager={isProjectManager}
              currentUserId={currentUserId}
              application={dataApp?.payload}
            />
          </div>

          {/* RIGHT COLUMN: Sidebar (company code and members) */}
          <aside className="flex flex-col gap-6 xl:sticky xl:top-6">
            <CompanyCodeCard
              companyCode={
                getCompany?.payload?.inviteCode ??
                getCompany?.payload?.companyCode
              }
              canSeeInviteCode={isCompanyAdmin || isProjectManager}
            />
            <AllMembersCard
              visibleMembers={getMember?.payload}
              isCompanyAdmin={isCompanyAdmin}
              currentUserId={currentUserId}
              companyId={getCompany?.payload?.companyId}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}
