import React from "react";
import Menu1 from "@/components/Menu1";
import Link from "next/link";
import MemberStaticInCompanyCard from "./MemberStaticInCompanyCard";


export default function CompanyCard({data}) {
  // console.log( "data:",data);

  return (
    <main>
      <div className="w-[290px] h-[349px] bg-white shadow-md border rounded-radius ">
        <Link href={"/company/companydetail"}>
          <div className="relative left-[11px] top-3">
            <img className="rounded-radius w-[266px] h-[172px]" src={data?.cover_photo} alt="ABA"/>
          </div>
        </Link>

        <div className="flex justify-evenly ">
          <div className="w-[40px] h-[40px] mt-5 right-5 relative">
            <img className="rounded-full" src={data?.profile_photo} alt="profile" />
          </div>

          <div className="mt-5 right-[45px] relative ">
            <h1 className="font-medium text-paragraph14_medium text-label_color">{data?.name}</h1>
            <p className="mb-1 text-paragraph_small_regular text-gray_slate">Company</p>
          </div>

          <div className="relative left-6 top-3">
            <Menu1 companyId = {data.companyId}/>
          </div>

        </div>

        <div className="mx-5 relative text-paragraph14_regular w-[230px] line-clamp-3 ">
          <p>{data?.description}</p>
        </div>

        <div>
          <div>
            <MemberStaticInCompanyCard/>
          </div>

          <div className="relative bottom-5 right-5">
            <h1 className="relative font-bold text-paragraph14_regular text-primary left-56">{data?.user}</h1>
          </div>
          
        </div>
      </div>
    </main>
  );
}
