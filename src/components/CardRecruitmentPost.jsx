'use client'
import { mediaUrl } from "@/utils/mediaUrl";
import React, {useEffect, useState} from 'react';
import Image from 'next/image';
import ApplyForm from './ApplyFormComponent';
import ReportForm from './ReportForm';
import EditRecruitmentPostForm from './EditRecruitmentPostForm';
import TogglePhaseStatusButton from './TogglePhaseStatusButton';
import Link from 'next/link';

const CardRecruitmentPost = ({ prop,detail}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };
  function formatDate(date) {
    const now = new Date();
    const parsedDate = new Date(date);
    const diffTime = Math.abs(now - parsedDate);
    const diffMinutes = Math.floor(diffTime / (1000 * 60));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffWeeks = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7));
    const diffMonths = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 30));

    if (diffMinutes < 1) {
      return 'just now';
    } else if (diffMinutes < 60) {
      return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    } else if (diffDays < 7) {
      return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    } else if (diffWeeks < 4) {
      return `${diffWeeks} week${diffWeeks > 1 ? 's' : ''} ago`;
    } else if (diffMonths < 12) {
      return `${diffMonths} month${diffMonths > 1 ? 's' : ''} ago`;
    } else {
      const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      };
      return `Since ${parsedDate.toLocaleDateString(undefined, options)}`;
    }
  }

  // Example usage
  const date = new Date(prop?.createdAt);
  const formattedCreatedAt = formatDate(date);
  console.log(formattedCreatedAt);
  console.log("TimeInPost  : ",prop,prop?.createdAt)



  const [showButton, setShowButton] = useState(true);
  const [text] = useState(prop?.description);

  useEffect(() => {
    const wordCount = text?.split(/\s+/).length;
    setShowButton(wordCount > 3);
  }, [text]);


  const hasValidImage = (imageUrl) => {
    if (!imageUrl) return false;
    const extension = imageUrl.split('.').pop().toLowerCase();
    return ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(extension);
  };

  return (
    <main>
      <div className='w-full shadow bg-white px-[26px] py-[18px]'>
        <div className='flex items-center gap-2 flex-wrap'>
          <div className={`w-[123px] h-[20px] ${prop?.type === "recruitment" ? "bg-status_recruitment" : "bg-status_bug_hunting"} text-white px-[15px] rounded-[5px] text-paragraph14_regular text-center`}>
            {(prop?.type) === "recruitment" ? "Recruitment" : "Bug hunting"}
          </div>
          <div className={`h-[20px] px-[10px] rounded-[5px] text-paragraph14_regular text-center text-white ${prop?.status === "CLOSED" ? "bg-gray-400" : "bg-green-600"}`}>
            {prop?.status === "CLOSED" ? "Closed" : "Open"}
          </div>
          {prop?.type === "recruitment" && prop?.projectName && (
            <div className="h-[20px] px-[10px] rounded-[5px] text-paragraph14_regular text-center text-white bg-slate-500">
              {prop.projectName}
            </div>
          )}
        </div>
        <h1 className='mt-[12px] leading-10 text-sub_header_medium text-black'>{prop?.type === "recruitment" ? (prop?.title) : (prop?.phaseName)}</h1>
        <div className='my-[14px] flex items-center'>
          <Image src={'/assets/solar_dollar-broken.svg'} width={22} height={22} alt='icon' />
          <div className='mx-[4px] text-paragraph16_medium text-black'>{(prop?.type)==="recruitment"? (prop?.fee? (prop?.fee) : "0"):(prop?.price? (prop?.price): "0")}<span className='text-[#797474b7]'>/month</span></div>
        </div>
        <div className='mb-[14px]'>
          <div className='w-[643px] h-[401px] contents'>
          {hasValidImage(prop?.image) ? (
                  <div>
                    <button className="w-full" onClick={()=>document.getElementById(`${prop?.phaseId? `image${prop?.phaseId}`:`image${prop?.postRecruitmentId}`}`).showModal()}>
                      <Image src={`${mediaUrl(prop?.image)}`} width={401} height={401} className='w-full border-none mb-[14px]' alt='all post' />
                    </button>
                      <dialog id={`${prop?.phaseId? `image${prop?.phaseId}`:`image${prop?.postRecruitmentId}`}`} className="modal rounded-none p-0 bg-none">
                        <div className="modal-box bg-transparent p-0 max-w-[800px] rounded-none ">
                          <Image src={`${mediaUrl(prop?.image)}`} width={401} height={401} className='w-full border-none ' alt='all post' />
                        </div>
                        <form method="dialog" className="modal-backdrop">
                          <button>close</button>
                        </form>
                      </dialog>
                  </div>
              ) : (
                  ''
              )}
          </div>
          {prop?.detail === "detail" ? (
            <p className={`paragraph16_regular text-black`}>{prop?.description}</p>
          ) : (
            <div>
              <p className={`paragraph16_regular text-black ${isExpanded ? '' : 'line-clamp-3'}`}>{prop?.description}</p>
                <button className='text-primary' onClick={handleToggle}>
                  {detail? "" :(
                  showButton === true?
                  (isExpanded ? 'See less' : 'See more'): '')}
                </button>
            </div>
          )}
        </div>
        <div className='paragraph16_regular text-placeholder_color mb-[7px]'>{formattedCreatedAt}</div>
        <div className='flex w-full'>
          <div className='w-[70%] flex'>
            <div  className='w-[45px] h-[45px]'>
              <Link href={`/company-profile/${prop?.companyId}`}>
                <Image className='rounded-full w-[full] h-[44px] bg-contain' src={`${mediaUrl(prop?.companyProfile)}`} width={44} height={44} />
              </Link>
            </div>

            <div className='ml-[15px] w-[80%] '>
              <Link href={`/company-profile/${prop?.companyId}`}>
              <h3 className='text-paragraph16_regular text-black'>{prop?.companyName}</h3>
              </Link>
              <p className='text-placeholder_color text-paragraph14_regular line-clamp-1'>{prop?.companyDescription}</p>
            </div>
          </div>
          <div className='w-[30%] flex items-center justify-end gap-2'>
            <div className='w-max-[150px] h-[31px] text-paragraph14_medium text-white bg-primary rounded-[50px] flex items-center gap-2'>
              {prop?.type === "recruitment" ? (
                <>
                  {prop?.canManage && <EditRecruitmentPostForm post={prop} />}
                  {prop?.status === "CLOSED" ? (
                    <span className="w-[190px] h-[31px] flex items-center justify-center text-paragraph14_medium text-white bg-gray-400 rounded-[50px] cursor-not-allowed">
                      No longer accepting
                    </span>
                  ) : (
                    <ApplyForm postId={prop} />
                  )}
                </>
              ) : (
                <>
                  {prop?.canManage && <TogglePhaseStatusButton phaseId={prop?.phaseId} status={prop?.status} />}
                  {prop?.status === "CLOSED" ? (
                    <span className="w-[190px] h-[31px] flex items-center justify-center text-paragraph14_medium text-white bg-gray-400 rounded-[50px] cursor-not-allowed">
                      No longer accepting
                    </span>
                  ) : (
                    <ReportForm IdPhase={prop?.phaseId} />
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CardRecruitmentPost;

