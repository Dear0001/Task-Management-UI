import { mediaUrl } from "@/utils/mediaUrl";
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function TopCompanySmallCard({dataProp}) {
  return (
    <main>
      <Link href={`/company-profile/${dataProp?.companyId}`}>
        <div className='w-[327px] h-[56px] flex p-2 bg-white rounded-[7px] items-center hover:bg-gray-200'>
          <Image src={`${mediaUrl(dataProp?.companyProfile)}`} width={44} height={44} className='w-[44px] h-[44px] rounded-full' alt="" ></Image>
          <div className='p-1 pl-3'>
              <p className=' text-paragraph16_regular'>{dataProp?.companyName}</p>
              <p className='text-gray-400 text-paragraph14_regular line-clamp-1'>{dataProp?.description}</p>
          </div>
        </div>
      </Link>
    </main>
  )
}

export default TopCompanySmallCard