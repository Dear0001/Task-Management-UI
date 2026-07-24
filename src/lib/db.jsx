
'use client'
import { fetchMyCompany } from '@/service/TableService';
import React from 'react'
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { myComponent } from '@/lib/db';
function MyCompanyComponent() {

  return (
    <div className='flex-col p-0'>
        <div className='flex justify-center'>
            <button className='px-10 py-1 ml-2 text-white bg-primary rounded-radius text-paragrqph18_regular'>
               + Create
            </button>
        </div>
        <div className='flex-col justify-center pt-3'>
            {
                myComponent?.map((item,key) =>(
                <div key={key} className='w-[200px] h-[34px] flex pl-8 '>
                    <Image src={item.image} 
                    className='w-[24px] h-[24px] rounded-full' width={24} height={24}  />
                    <div className='p-1 pl-3'>
                        <p className=' text-paragraph16_medium text-blue-primary'>{item.name}</p>
                    </div>
                </div>
                )
            )}
            
        </div>
    </div>
  )
}

export default MyCompanyComponent