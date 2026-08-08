'use client'
import { joinPhaseByLink } from '@/service/phase.service'
import Image from 'next/image'
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import { toast } from 'react-toastify';

const Page = ({ params }) => {
  const code = params?.code;
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    setLoading(true); 
    console.log("RESPONSE LINKS", code);

    try {
      const response = await joinPhaseByLink(code);
      console.log("RESPONSE LINKS", response);
      
      if (response?.code === 200) {
        toast.success(response?.message)
        router.push(`/company/company-detail/${params.companyId}/project-detail/${response?.payload}`);
      } else  if(response?.status === 404) {
        toast.warning(response?.detail)
      }
    } catch (error) {
      toast.error("Error joining phase:", error)
    } finally {
      setLoading(false); 
    }
  }

  return (
    <div className='w-full max-w-[790px] mx-auto mt-16 sm:mt-24 lg:mt-[140px] rounded-2xl'>
      <div className="mt-8 sm:mt-16 mx-3">
        <div className="mx-auto py-8 sm:py-16 px-4 sm:px-6 lg:px-8">
        <Image src={`/assets/logo/blueLogo.svg`} width={500} height={500} alt="Logo" className='h-auto mx-auto max-w-2xl -mt-10' />
          <div className="relative isolate overflow-hidden px-4 sm:px-6 py-8 sm:py-[50px] text-center sm:rounded-3xl sm:px-16">
            <h2 className="font-nudge-extrabold mx-auto max-w-2xl text-xl sm:text-2xl font-bold text-primary uppercase tracking-wide sm:text-4xl">
              Join our community now
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base sm:text-lg leading-8 text-gray-600">
              Experience the benefits of our community. No obligations, just join and explore.
            </p>
            <div className="isolate flex items-center justify-center -space-x-2 overflow-hidden">

              <span className="!ml-2 font-bold italic text-primary">Join these awesome members</span>
            </div>
            <div className="mt-8 flex items-center justify-center gap-x-6">
              <div className="text-md relative inline-flex items-center gap-x-2 rounded-lg bg-primary px-6 py-4 font-semibold text-white shadow-sm hover:bg-blue-600 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600">
                <input type="text" name='code' value={code} className='hidden' readOnly />
                <button onClick={handleSubmit} >
                  {loading ? 'Loading...' : 'Join Now'}
                </button>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="-mr-0.5 h-5 w-5">
                  <path fillRule="evenodd" d="M16.72 7.72a.75.75 0 011.06 0l3.75 3.75a.75.75 0 010 1.06l-3.75 3.75a.75.75 0 11-1.06-1.06l2.47-2.47H3a.75.75 0 010-1.5h16.19l-2.47-2.47a.75.75 0 010-1.06z" clipRule="evenodd"></path>
                </svg>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
