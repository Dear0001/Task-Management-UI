import { mediaUrl } from "@/utils/mediaUrl";
//MemberCard.jsx
import Image from 'next/image'
import React from 'react'

function MemberCard({propData}) {
  console.log("firstttttt",propData)
  return (
    <div className='w-full h-[106px] hover:shadow-lg transition bg-white rounded-radius shadow-md p-4 flex items-center' >
        <Image src={`${propData?.profileImage === null? ( propData?.gender === "male"? "/assets/images/default_profile_male.svg" : (propData?.gender === "female")? "/assets/images/default_profile_female.svg"  : "" ): (`${mediaUrl(propData?.profileImage)}`)}`} width={56} height={56} className='rounded-full h-14 w-14'/>
        <div className='flex-col px-3'>
            <h3 className=' text-paragraph16_medium'>{propData.firstName} {propData.lastName}</h3>
            <div className=' text-paragraph_small_regular text-primary'>{propData.roleName}</div>
            <div className='text-gray-400 text-paragraph_small_regular'>{propData.email}</div>
        </div>
    </div>
  )
}

export default MemberCard