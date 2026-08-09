"use server";

import { insertNewReport } from "@/service/newfeed.service";

export async function handleReport(IdPhase, reportInput) {
  console.log("Report : ", reportInput, IdPhase);

  if (reportInput?.location && reportInput.location.length > 0) {
    const file = reportInput.location[0];
    const formData = new FormData();
    // backend expects MultipartFile field named 'image'
    formData.append("image", file);
    if (reportInput?.description)
      formData.append("description", reportInput.description);
    if (reportInput?.problem) formData.append("problem", reportInput.problem);
    formData.append("phaseId", IdPhase);
    const res = await insertNewReport(formData);
    console.log(res);
    return res;
  } else {
    const newReport = {
      description: reportInput?.description,
      location: reportInput?.location,
      problem: reportInput?.problem,
      phaseId: IdPhase,
    };
    const res = await insertNewReport(newReport);
    console.log(res);
    return res;
  }
}
