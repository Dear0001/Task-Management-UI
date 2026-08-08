import { mediaUrl } from "@/utils/mediaUrl";
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function TopRecruitmentSmallCard({ dataProp }) {
  return (
    <Link href={`/post-detail/${dataProp?.postRecruitmentId}`} className="block w-full rounded-[24px] border border-slate-200 bg-slate-50 p-3 transition hover:border-primary hover:bg-white">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-14 w-14 min-w-[56px] items-center justify-center rounded-2xl bg-white shadow-sm">
            <Image
              src={dataProp?.image ? mediaUrl(dataProp.image) : "/assets/images/default_img_company.png"}
              width={44}
              height={44}
              className="h-11 w-11 rounded-2xl object-cover"
              alt="Company image"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-950">
              {dataProp?.title}
            </p>
            <p className="truncate text-xs text-slate-500">
              {dataProp?.description}
            </p>
          </div>
        </div>
    </Link>
  );
}

export default TopRecruitmentSmallCard