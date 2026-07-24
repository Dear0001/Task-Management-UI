import { mediaUrl } from "@/utils/mediaUrl";
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function TopRecruitmentSmallCard({dataProp}) {
  console.log("dataRecruit : ",dataProp)
  return (
    <div>
      <Link href={`/post-detail/${dataProp?.postRecruitmentId}`}>
        <div className='w-[327px] h-[56px] flex p-2 bg-white hover:bg-gray-200 rounded-[5px] items-center'>
          <Image
            src={dataProp?.image ? mediaUrl(dataProp.image) : "/assets/images/default_img_company.png"}
            width={44}
            height={44}
            className="h-[44px] w-[44px] rounded-[5px]"
            alt=""
          /> 
          <div className='p-1 pl-3'>
              <p className=' text-paragraph16_regular line-clamp-1'>{dataProp?.title}</p>
              <p className='text-gray-400 text-paragraph14_regular line-clamp-1'>{dataProp?.description}</p>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default TopRecruitmentSmallCard