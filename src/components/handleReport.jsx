'use server';

import { insertNewReport } from "@/service/newfeed.service";

export async function handleReport(IdPhase, reportInput) {
    console.log("Report : ", reportInput, IdPhase);

    const newReport = { 
        description: reportInput?.description, 
        location: reportInput?.location,       
        problem: reportInput?.location,         
        phaseId: IdPhase  
    };

    console.log("first : ", newReport);

    const res = await insertNewReport(newReport)
    console.log(res);
    return res;
}
