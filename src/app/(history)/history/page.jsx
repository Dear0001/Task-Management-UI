//page.jsx
import CardDetailFeedbackHistory from '@/components/CardDetailFeedbackHistory'
import React from 'react'
import { getAllHistory } from '@/service/historyService'
import Image from 'next/image'

export const dynamic = "force-dynamic"

async function History() {
  const data = await getAllHistory();
 
  return (

    <main>
      <div className='w-full '>
        <div className='border border-primary border-opacity-40 bg-white w-full max-w-[1170px] min-h-[500px] mx-auto my-6 sm:my-8 lg:my-10 2xl:my-14 rounded-radius shadow-md'>
          <div className='mt-7 mx-7'>
            <h1 className='font-medium text-primary md:text-paragraph16_medium lg:text-paragrqph18_regular 2xl:text-sub_header_medium'>Feedback History</h1>
            <p className='lg:mt-2 2xl:mt-4 text-gray_slate text-paragraph_small_regular md:text-paragraph14_regular lg:text-paragraph14_regular 2xl:text-paragraph16_regular'>Showing your all histories with a clear view</p>
          </div>
          <hr className='mt-5 border border-opacity-50 border-primary ' />
           {data?.payload?.length>0 ?(
             <CardDetailFeedbackHistory prop={data} />

           ):(
           <div className='relative p-20 mt-[68px] flex justify-center'> 
            <Image
              src={"/assets/images/No_data_found.png"}
              alt="No Data Found"
              width={300}
              height={300}
                
              /></div>)}
         
        </div>
      </div>
    </main>
  )
}

export default History