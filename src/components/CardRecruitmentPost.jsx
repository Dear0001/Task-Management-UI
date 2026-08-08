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
      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white ${prop?.type === "recruitment" ? "bg-status_recruitment" : "bg-status_bug_hunting"}`}>
              {prop?.type === "recruitment" ? "Recruitment" : "Bug Hunting"}
            </span>
            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white ${prop?.status === "CLOSED" ? "bg-gray-400" : "bg-green-600"}`}>
              {prop?.status === "CLOSED" ? "Closed" : "Open"}
            </span>
            {prop?.type === "recruitment" && prop?.projectName && (
              <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                {prop.projectName}
              </span>
            )}
          </div>
          <div className="text-sm text-slate-500">{formattedCreatedAt}</div>
        </div>

        <h2 className="mt-5 text-2xl font-semibold text-slate-950 sm:text-3xl">
          {prop?.type === "recruitment" ? prop?.title : prop?.phaseName}
        </h2>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-slate-700">
          <Image src={'/assets/solar_dollar-broken.svg'} width={22} height={22} alt="price icon" />
          <span className="text-lg font-semibold text-slate-950">
            {(prop?.type) === "recruitment" ? (prop?.fee ?? 0) : (prop?.price ?? 0)}
          </span>
          <span className="text-sm text-slate-500">/month</span>
        </div>

        {hasValidImage(prop?.image) && (
            <button
              type="button"
              className="mt-6 block w-full relative z-0 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 transition hover:border-primary"
              onClick={() => document.getElementById(`${prop?.phaseId ? `image${prop?.phaseId}` : `image${prop?.postRecruitmentId}`}`).showModal()}
            >
            <Image
              src={`${mediaUrl(prop?.image)}`}
              width={800}
              height={450}
              className="h-auto w-full object-cover"
              alt="post image"
            />
          </button>
        )}

        <div className="mt-6 space-y-3">
          <p className={`text-base leading-7 text-slate-700 ${prop?.detail === "detail" ? "" : isExpanded ? "" : "line-clamp-3"}`}>
            {prop?.description}
          </p>
          {prop?.detail !== "detail" && showButton && (
            <button className="text-sm font-semibold text-primary" onClick={handleToggle}>
              {isExpanded ? "See less" : "See more"}
            </button>
          )}
        </div>

        <div className="mt-3 gap-3 border-t border-slate-200 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="items-center gap-3">
            <Link href={`/company-profile/${prop?.companyId}`}>
              <Image
                className="h-11 w-11 rounded-full object-cover"
                src={`${mediaUrl(prop?.companyProfile)}`}
                width={44}
                height={44}
                alt="company logo"
              />
            </Link>
            <div className="min-w-0 flex-1">
              <Link href={`/company-profile/${prop?.companyId}`}>
                <h3 className="truncate text-base font-semibold text-slate-900">
                  {prop?.companyName}
                </h3>
              </Link>
              <p className="truncate text-sm text-slate-500">
                {prop?.companyDescription}
              </p>
            </div>
          </div>
          <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
            {prop?.type === "recruitment" ? (
              <> 
                {prop?.canManage && <EditRecruitmentPostForm post={prop} />}
                {prop?.status === "CLOSED" ? (
                  <span className="rounded-full bg-gray-300 px-4 py-2 text-sm font-semibold text-slate-700">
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
                  <span className="rounded-full bg-gray-300 px-4 py-2 text-sm font-semibold text-slate-700">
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
  );
};

export default CardRecruitmentPost;

