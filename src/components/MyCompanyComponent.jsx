import { mediaUrl } from "@/utils/mediaUrl";
// 'use server'
import React from 'react'
import Image from 'next/image';
const MyCompanyComponent = ({item}) => {
  return (
    <div className='flex-col p-0'>
        <div className='flex justify-center'>
        </div>
        <div className='flex-col justify-center pt-3'>           
            {
                <div key={item?.companyId} className='w-[200px] h-[38px] flex pl-8'>
                    <div className='flex items-center cursor-pointer justify-center w-[30px]'>
                        <Image
                    src={item?.profileImage ? mediaUrl(item?.profileImage) : "/assets/images/member.svg"}
                    className='w-[24px] h-[24px] rounded-full' width={24} height={24}  />
                    </div>
                    <div className='p-1 pl-3 flex items-center'>
                        <p className=' text-paragraph14_regular text-blue-primary leading-3  w-32 line-clamp-1'>{item?.companyName}</p>
                    </div>
                </div>
            }        
        </div>
    </div>
  )
}

export default MyCompanyComponent