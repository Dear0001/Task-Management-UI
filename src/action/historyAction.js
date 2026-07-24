'use server'
import { deleteHistory } from "@/service/historyService";
import { revalidateTag } from "next/cache";

export async function deleteHistoryaction (rateandfeedbackid){
        await deleteHistory(rateandfeedbackid)
        revalidateTag('history')
}