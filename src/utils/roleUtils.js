/**
 * Normalizes API role_name values for UI checks against the v2 role model:
 * COMPANY_OWNER, PROJECT_MANAGER, PHASE_LEAD, DEVELOPER, RECRUITER, BUG_HUNTER.
 */
export function normalizeRoleKey(roleName) {
  const raw = String(roleName ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");

  if (
    raw === "company_owner" ||
    raw === "owner_company" ||
    raw === "admin" ||
    raw === "company_admin" ||
    raw === "companyadmin" ||
    raw === "owner"
  ) {
    return "company_owner";
  }
  if (raw === "project_manager" || raw === "projectmanager" || raw === "pm") {
    return "project_manager";
  }
  if (raw === "phase_lead" || raw === "phaselead") return "phase_lead";
  if (raw === "developer") return "developer";
  if (raw === "recruiter") return "recruiter";
  if (raw === "bug_hunter" || raw === "bughunter" || raw === "tester")
    return "bug_hunter";
  return raw;
}

export function isCompanyOwnerRole(roleName) {
  return normalizeRoleKey(roleName) === "company_owner";
}

/** @deprecated use isCompanyOwnerRole */
export function isCompanyAdminRole(roleName) {
  return isCompanyOwnerRole(roleName);
}

export function isProjectManagerRole(roleName) {
  return normalizeRoleKey(roleName) === "project_manager";
}

export function isPhaseLeadRole(roleName) {
  return normalizeRoleKey(roleName) === "phase_lead";
}

export function isDeveloperRole(roleName) {
  return normalizeRoleKey(roleName) === "developer";
}

export function isRecruiterRole(roleName) {
  return normalizeRoleKey(roleName) === "recruiter";
}

export function isBugHunterRole(roleName) {
  return normalizeRoleKey(roleName) === "bug_hunter";
}

/** Company code: visible to company owner and project manager */
export function canViewCompanyInviteCode(roleName) {
  const k = normalizeRoleKey(roleName);
  return k === "company_owner" || k === "project_manager";
}

export function canRemoveCompanyMembers(roleName) {
  return isCompanyOwnerRole(roleName);
}

/** Roles an owner can grant through the invite-member flow (never COMPANY_OWNER or BUG_HUNTER). */
export const ASSIGNABLE_ROLES = [
  { roleId: 2, key: "project_manager", label: "Project Manager" },
  { roleId: 3, key: "phase_lead", label: "Phase Lead" },
  { roleId: 4, key: "developer", label: "Developer" },
  { roleId: 5, key: "recruiter", label: "Recruiter" },
];
