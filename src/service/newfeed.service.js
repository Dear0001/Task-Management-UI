"use server";
import { getToken } from "@/app/api/auth/GetToken";
import { baseURL } from "@/utils/constants";
import { parseJsonResponse } from "@/utils/parseJsonResponse";

export const GetAllPost = async () => {
  const header = await getToken();
  const res = await fetch(`${baseURL}newsfeed/getNewsfeed?offset=1&limit=10`, {
    headers: header,
    cache: "no-store",
  });
  return parseJsonResponse(res);
};

export const GetAllRecruitment = async () => {
  const header = await getToken();
  const res = await fetch(
    `${baseURL}postRecruitments/getAllPostRecruitments?offset=1&limit=50`,
    {
      headers: header,
      cache: "no-store",
    },
  );
  return parseJsonResponse(res);
};

export const GetAllPulicPhase = async () => {
  const header = await getToken();
  const res = await fetch(
    `${baseURL}phases/getAllPublicPhase?offset=1&limit=10`,
    {
      headers: header,
      cache: "no-store",
    },
  );
  return parseJsonResponse(res);
};

export const getAllTopCompany = async () => {
  const header = await getToken();
  const res = await fetch(`${baseURL}company/getTopCompany`, {
    headers: header,
    cache: "no-store",
    next: { tags: ["topCompany"] },
  });
  return parseJsonResponse(res);
};

export const getLatestRecruitmentPost = async () => {
  const header = await getToken();
  const res = await fetch(
    `${baseURL}postRecruitments/getAllPostRecruitments?offset=1&limit=5`,
    {
      headers: header,
      cache: "no-store",
      next: { tags: ["latestRecruitment"] },
    },
  );
  return parseJsonResponse(res);
};

export const insertNewReport = async (newReport) => {
  console.log("DataReportInService", newReport);

  const header = await getToken();
  try {
    // If newReport is FormData, remove content-type so fetch can set boundary.
    let options;
    if (typeof FormData !== "undefined" && newReport instanceof FormData) {
      const headers = { ...header };
      if (headers["Content-Type"]) delete headers["Content-Type"];
      options = { method: "POST", headers, body: newReport };
    } else {
      options = {
        method: "POST",
        headers: header,
        body: JSON.stringify(newReport),
      };
    }
    const res = await fetch(`${baseURL}reports/createReportPhase`, options);
    console.log(" res in service ", res);
    const data = await parseJsonResponse(res);
    console.log("DataReports", data);
    return data;
  } catch (error) {
    console.log("ErrorInService", error);
  }
};
