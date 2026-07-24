'use client'
import { useLogout } from '@/utils/auth'
import Image from 'next/image'
import React from 'react'

const LogoutComponent = () => {
  return (
        <button onClick={useLogout} className='flex w-full items-center rounded-[5px] py-[3px] mt-1 px-[12px] hover:bg-[#D9D9D9] hover:bg-opacity-60 hover:cursor-pointer'>
            <Image src="../../assets/icons/dropdown_navbar_logout.svg" width={15} height={17} />
            <p className='pl-[20px] text-primary text-paragraph18_regular'>Logout</p>
        </button>
  )
}

export default LogoutComponent