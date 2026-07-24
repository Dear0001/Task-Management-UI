"use server";

import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";
import { revalidateTag } from "next/cache";
import { console } from "next/dist/compiled/@edge-runtime/primitives";
export const getAllCompany = async () => {
  const header = await getToken();
  //get all companyCard
  const res = await fetch(`${baseURL}dashboard/getAllCompanies?offset=1&limit=200`,
    { 
      cache:'no-store',
      next: { tags: ['company'] },
      headers: header
    }
  );
  const data = await res?.json();
  return data;
};

//Insert companyCard
export const insertCompanyService = async (companyData) => {
  const header = await getToken();
  try {
    const res = await fetch(`${baseURL}company/createCompany`, {
      method: "POST",
      next: { tags: ['company'] },
      cache: "no-store",
      headers: header,
      body: JSON.stringify(companyData),
    });
    const data = await res?.json();
    return data;
  } catch (error) {
    console.error(error)
    throw new Error('Failed to create company: ' + error.message);
  }
};

//Delete CompanyCard
export const deleteCompanyCard = async (companyId) => {
  const header = await getToken();
  const res = await fetch(`${baseURL}company/${companyId}`, {
    method: "DELETE",
    next: { tags: ["company"] },
    headers: header,
  });
  const data = await res?.json();
  return data;
};

export const uploadImage = async (formData) => {
  const header = await getToken();
  const res = await fetch(`${baseURL}files/uploadFile`,
    {
      method: "POST",
      next: { tags: ['company'] },
      body: formData,
    }
  );
  const data = await res?.json();
  return data?.payload;
};

export const updateCompanyCard = async (companyId, newCardCompany) => {
  try {
    const header = await getToken();
    const res = await fetch(`${baseURL}company/${companyId}`, {
      method: "PUT",
      next: { tags: ['company'] },
      headers: header,
      body: JSON.stringify(newCardCompany),
    });

    const responseData = await res.json(); 
    
    if (!res.ok) {
      console.error("Error response data:", responseData);
    }
    console.log("object",responseData);
    return responseData;
  } catch (error) {
    console.error('Error updating company:', error.message);
    throw error; // Re-throw the error to be handled by the caller
  }
};

export const getCurrentUserRoleInCompany = async (companyId) => {
  try {
    const header = await getToken();
    const res = await fetch(`${baseURL}company/${companyId}/current-user-role`, {
      headers: header,
      cache: "no-store",
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching current user role:", error);
    return null;
  }
};

export const getAllMembersInCompany = async (companyId) => {
  try {
    const header = await getToken();
    const res = await fetch(`${baseURL}company/members/${companyId}`, {
      headers: header,
      next: { tags: ["company"] },
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const contentType = res.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      throw new TypeError("Received non-JSON response");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching members:", error);
    return null; // Or handle the error as needed
  }
};

export const getCompanyById = async (companyId) => {
  const header = await getToken();
  try {
    const res = await fetch(`${baseURL}company/${companyId}`, {
      method: "GET",
      headers: header,
    });
    const data = res.json();
    return data;
  } catch (error) {
    console.error("Error fetching company by ID:", error);
    throw error;
  }
};

  export const joinCompanyByCode = async (code) => {
    const header = await getToken();
    const res = await fetch(`${baseURL}company/join-company?code=${code.code}`,{
      method: 'POST',
      headers: header,
      next:{tags:['company']},
      body:JSON.stringify(code)
    });
    const data = await res.json();
    return data;
  }

  // Owner-only: grant an existing user (by email) one of the assignable company roles
  // (PROJECT_MANAGER, PHASE_LEAD, DEVELOPER, RECRUITER).
  export const inviteMember = async ({ email, companyId, roleId, projectId, phaseId }) => {
    const header = await getToken();
    const res = await fetch(`${baseURL}company/invite-member`, {
      method: "POST",
      headers: header,
      next: { tags: ["company"] },
      body: JSON.stringify({ email, companyId, roleId, projectId, phaseId }),
    });
    const data = await res.json();
    return data;
  }


