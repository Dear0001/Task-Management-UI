"use server";

import { InsertRateFeedbackService } from '@/service/RateFeedback.service';
import { revalidateTag } from "next/cache";

export const createRateFeedback = async (rateFeedbackData) => { 
        const newRateFeedBackData ={
                feedback : rateFeedbackData.feedback,
                rateValue : rateFeedbackData.rateValue,
                companyId : rateFeedbackData.companyId,
                userId: rateFeedbackData.userId,

        }
        console.log("gggg",newRateFeedBackData);
        const response = await InsertRateFeedbackService(newRateFeedBackData);
         
        return response; 
    
};


