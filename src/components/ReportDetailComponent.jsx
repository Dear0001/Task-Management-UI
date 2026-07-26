import { mediaUrl } from "@/utils/mediaUrl";
import React, { useState, useEffect } from "react";
import { GetAllReportById } from "@/service/Dashboard.service";

export default function ReportDetailComponent({ onClose, datareport }) {
  const [toastVisible, setToastVisible] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [reportDetails, setReportDetails] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const Id = datareport?.reportId;
        const ReportDetailbyId = await GetAllReportById(Id);
        if (isMounted) {
          setReportDetails(ReportDetailbyId);
          console.log("Data ReportDetailbyId", ReportDetailbyId);
        }
      } catch (error) {
        console.error("Error fetching report details:", error);
      }
    };

    if (datareport?.reportId) {
      fetchData();
    }

    return () => {
      isMounted = false;
    };
  }, [datareport?.reportId]);

  const handleCopy = () => {
    navigator.clipboard
      .writeText(datareport?.location)
      .then(() => {
        setIsCopied(true);
        setToastVisible(true);
        setTimeout(() => {
          setToastVisible(false);
          setIsCopied(false);
        }, 2000);
      })
      .catch((err) => {
        console.error("Could not copy text: ", err);
      });
  };

  const truncateUrl = (url, length = 45) => {
    if (!url) return "";
    if (url.length <= length) return url;
    const start = url.slice(0, length / 2);
    const end = url.slice(-length / 2);
    return `${start}...${end}`;
  };

  return (
    <main className="max-w-[700px] border rounded-[20px]">
      <div className="w-[600px] h-[580px] py-[25px] px-[25px] shadow-md no-scrollbar">
        <div className="flex flex-row">
          <div className="ml-5">
            <img
              className="w-[60px] h-[60px] rounded-full"
              src={
                datareport?.avatar
                  ? mediaUrl(datareport.avatar)
                  : "/assets/images/default_profile_male.svg"
              }
              alt="profile image"
            />
          </div>
          <div className="px-3">
            <h2 className="text-paragraph16_medium text-black pt-3">
              {datareport?.firstName} {datareport?.lastName}
            </h2>
            <h2 className="text-paragraph16_regular pt-1 relative bottom-1">
              {datareport?.email}
            </h2>
          </div>
        </div>
        <div className="py-5 pl-[25px]">
          <div className="text-paragraph16_medium font-bold pb-3 text-label_color">
            Problem
          </div>
          <div className="resize-none block w-[500px] h-[54px] rounded-radius border-2 bg-white border-primary border-opacity-30">
            <p className="pl-3 py-3 text-paragraph16_regular">
              {datareport?.problem}
            </p>
          </div>
          <div className="py-5">
            <h1 className="text-paragraph16_medium font-bold pb-3 text-label_color">
              Description
            </h1>
            <div className="resize-none block h-[165px] w-[500px] rounded-radius border-2 bg-white border-primary border-opacity-30">
              <p className="pl-3 pr-3 py-3 text-paragraph16_regular">
                {datareport?.description}
              </p>
            </div>
          </div>
          <div>
            <h1 className="text-paragraph16_medium font-bold pb-3 text-label_color">
              Location
            </h1>
            <div className="flex items-center resize-none h-[54px] w-[500px] rounded-radius border-2 bg-white border-primary border-opacity-30">
              <p className="pl-3 py-3 flex-grow overflow-auto no-scrollbar text-paragraph16_regular">
                {truncateUrl(datareport?.location)}
              </p>
              <div
                className="relative right-4 cursor-pointer hover:bg-gray-200 p-1 rounded"
                onClick={handleCopy}
              >
                {isCopied ? (
                  <span
                    id="success-icon-course-url"
                    className="flex items-center bg-none"
                  >
                    <svg
                      className="w-3.5 h-3.5 text-blue-700 dark:text-blue-500 bg-none"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 16 12"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M1 5.917 5.724 10.5 15 1.5"
                      />
                    </svg>
                  </span>
                ) : (
                  <img src="/assets/Vector copy.svg" alt="Copy icon" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {toastVisible && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white py-2 px-4 rounded">
          Location URL copied to clipboard!
        </div>
      )}
    </main>
  );
}
