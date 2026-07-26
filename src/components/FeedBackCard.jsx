import { mediaUrl } from "@/utils/mediaUrl";
import { resolveAvatarSrc } from "@/utils/defaultAvatar";
import React, { useState, useEffect } from 'react';
import Image from "next/image";

function FeedBackCard({ prop }) {
  const { feedback, user, createdAt, rateValue } = prop;

  const renderStars = (rateValue) => {
    return Array.from({ length: 5 }, (_, i) => (
      <img
        key={i}
        className='w-[1em] h-[1em]'
        src={i < rateValue ? "/assets/Star 1.svg" : "/assets/Star 2.svg"}
        alt={i < rateValue ? "filled star" : "empty star"}
      />
    ));
  };

  const [isExpanded, setIsExpanded] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const wordCount = feedback?.split(/\s+/).length;
    setShowButton(wordCount > 20); // Adjust the number 20 to set your desired limit
  }, [feedback]);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className='my-[10px]'>
      <div className='relative w-[586px] h-auto rounded-radius p-3 shadow-around'>
        <div className='flex justify-between '>
          <div className='flex ml-3'>
            <Image
              src={resolveAvatarSrc(user?.avatar, user?.gender, mediaUrl)}
              width={55}
              height={55}
              className='w-10 h-10 rounded-full'
              alt={`${user?.firstName ?? ""} ${user?.lastName ?? ""}`}
            />
            <div className='px-3'>
              <h3 className='text-paragraph14_medium'>{user.firstName} {user.lastName}</h3>
              <p className='text-gray-400 text-paragraph_small_regular'>user</p>
            </div>
          </div>
          <div className='flex mr-2'>
            {renderStars(rateValue)}
          </div>
        </div>
        <div className='flex-col ml-3'>
          <h3 className='my-3 text-paragraph16_medium'>{feedback.title}</h3>
          <div>
            <p className={('text-paragraph14_regular text-justify w-[540px]', { 'line-clamp-3': !isExpanded })}>
              {feedback}
            </p>
            {showButton && (
              <button onClick={toggleExpand} className='text-primary'>
                {isExpanded ? 'Show Less' : 'See More'}
              </button>
            )}
          </div>
        </div>
        <div className='absolute flex items-center text-gray-400 bottom-3 right-2 text-paragraph14_regular'>
          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 256 256">
            <path fill="currentColor" d="M208 34h-26V24a6 6 0 0 0-12 0v10H86V24a6 6 0 0 0-12 0v10H48a14 14 0 0 0-14 14v160a14 14 0 0 0 14 14h160a14 14 0 0 0 14-14V48a14 14 0 0 0-14-14M48 46h26v10a6 6 0 0 0 12 0V46h84v10a6 6 0 0 0 12 0V46h26a2 2 0 0 1 2 2v34H46V48a2 2 0 0 1 2-2m160 164H48a2 2 0 0 1-2-2V94h164v114a2 2 0 0 1-2 2m-98-90v64a6 6 0 0 1-12 0v-54.29l-7.32 3.66a6 6 0 1 1-5.36-10.74l16-8A6 6 0 0 1 110 120m59.57 29.25L148 178h20a6 6 0 0 1 0 12h-32a6 6 0 0 1-4.8-9.6L160 142a10 10 0 1 0-16.65-11a6 6 0 1 1-10.35-6a22 22 0 1 1 36.62 24.26Z"/>
          </svg>
          <span className='px-2'>{createdAt ? new Date(createdAt).toLocaleDateString() : 'Date unknown'}</span>
        </div>
      </div>
    </div>
  );
}

export default FeedBackCard;
