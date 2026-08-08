"use client";
import React, { useState } from "react";
import ReportDetailComponent from "./ReportDetailComponent";
import ActionButton from './ActionButton';
import Image from "next/image";

function ReportDetailsPopup({ data}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
      <div>
        <button onClick={handleOpenModal} className="flex items-center">
          <div className="w-fit rounded-md bg-secondary flex justify-center items-center">
            <Image
                src="/assets/icons/report_list_in_db.svg"
                className="p-[10px]"
                alt=""
                width={40}
                height={40}
            />
          </div>
          <div className="ml-3">
            <h1 className="flex justify-start text-paragraph14_medium">
              {data?.problem && data.problem.length > 20
                  ? `${data.problem.slice(0, 20)}...`
                  : data?.problem}
            </h1>
            <p className="flex justify-start text-justify text-paragraph14_regular line-clamp-1">
              {data?.description && data.description.length > 33
                  ? `${data.description.slice(0, 33)}...`
                  : data?.description}
            </p>
          </div>
        </button>
        {isModalOpen && (
            <div className="fixed inset-0 flex items-center justify-center z-50">
              <div className="fixed inset-0 bg-black opacity-50" onClick={handleCloseModal}></div>
              <div className="bg-white rounded-md z-10 w-[90vw] max-w-[600px] max-h-[85vh] overflow-y-auto mx-auto my-auto relative">
                <div className="absolute top-0 right-0 m-2 text-gray-500">
                  <ActionButton variant="ghost" onClick={handleCloseModal} className="!w-[40px] !h-[40px] p-0">
                    <img src="/assets/cancel button.svg" alt="Close" />
                  </ActionButton>
                </div>
                <ReportDetailComponent onClose={handleCloseModal} datareport={data} />
              </div>
            </div>
        )}
      </div>
  );
}

export default ReportDetailsPopup;
