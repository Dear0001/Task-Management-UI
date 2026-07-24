"use server"
import { deleteMemberService } from "@/service/MemberService"
import { revalidateTag } from "next/cache";


export const deleteMemberAction = async (userId, companyId) => {
        try {
                const res = await deleteMemberService(userId, companyId);
                if(res?.status === "OK"){
                      revalidateTag('member');  
                }
                console.log("hello", res);            
                return res;
        }catch{
                console.log("Error");
        }
      
}