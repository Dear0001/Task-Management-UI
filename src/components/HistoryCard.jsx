"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import React, { useState } from "react";
import Menu2 from "./Menu2";
import Image from "next/image";
import { userRateToCompany } from "@/service/rateFeedbackService";
import Link from "next/link";

export function historyStatusFunc(rate) {
  const status =
    rate == 1
      ? "Poor"
      : rate == 2
        ? "Fair"
        : rate == 3
          ? "Average"
          : rate == 4
            ? "Good"
            : rate == 5
              ? "Well"
              : "Unbiased";
  return status;
}

export function validateReportStatus(status) {
  const color =
    status == "Poor"
      ? "bg-[#FF0000]"
      : status == "Fair"
        ? "bg-[#D1BF00]"
        : status == "Average"
          ? "bg-[#FF8832]"
          : status == "Good"
            ? "bg-[#3077FF]"
            : status == "Well"
              ? "bg-[#01AE12]"
              : "bg-[#9B9A9B]";
  return color;
}
export function validateReportBackground(status) {
  const color =
    status == "Poor"
      ? "bg-[#ffe1e1]"
      : status == "Fair"
        ? "bg-[#f8ffc8]"
        : status == "Average"
          ? "bg-[#ffecd4]"
          : status == "Good"
            ? "bg-[#dae9ff]"
            : status == "Well"
              ? "bg-[#d8ffdb]"
              : "bg-[#ededed]";
  return color;
}

function HistoryCard({ data }) {
  console.log(data, ' my data here')

  console.log("props in history card", data);
  const [error, setError] = useState(null);
  const [companyId, setCompanyId] = useState();
  const [formData, setFormData] = useState({
    rating: 0, // Initial rating state
    feedback: "", // Initial feedback state
  });

  const handleRatingChange = (rating) => {
    setFormData((prevState) => ({
      ...prevState,
      rating,
    }));
  };
  // Function to handle feedback change
  const handleFeedbackChange = (event) => {
    const { value } = event.target;
    setError(null);
    setFormData((prevState) => ({
      ...prevState,
      feedback: value,
    }));
  };
  // Function to submit feedback
  const handleSubmit = async (event) => {
    event.preventDefault();

    const { rating, feedback } = formData;

    if (feedback === "") {
      setError("Feedback can not be null");
    }
    console.log("this is company id : " + companyId);

    try {
      const rateAndFeedback = await userRateToCompany(
        feedback,
        rating,
        companyId
      );
      console.log(rateAndFeedback, "my rate feedback");
      if (rateAndFeedback.code === 201) {
        document.getElementById(`cardDetailfeedbackhistory${data?.rateFeedbackId}`).close();
        // Reset form after successful submission
        console.log("You have submited");
        setFormData({
          rating: 0,
          feedback: ""
        });
      } else {
        // Handle error scenario if needed
        console.error("Error: Failed to submit feedback");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };
  console.log(formData, 'form data')

  return (
    <main className="w-full sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

      {
        <div
          key={data?.rateFeedbackId}
          className={`p-3 shadow-md mt-10  rounded-radius ${validateReportBackground(
            historyStatusFunc(data?.rateValue)
          )} bg-r `}
        >
          {/* Detail Modal */}
          <dialog
            onClick={() => setCompanyId(data?.companyId)}
            id={`cardDetailfeedbackhistory${data?.rateFeedbackId}`}
            className={"modal"}
          >
            <div className="modal-box relative bg-red-600 w-[92vw] max-w-[600px] max-h-[85vh] p-4 shadow-around rounded-2xl border overflow-y-auto">
              <form className="flex justify-end" method="dialog">
                <button
                  className="absolute btn btn-sm btn-circle btn-ghost right-3 top-3"
                  onClick={() =>
                    document
                      .getElementById(
                        `cardDetailfeedbackhistory${data?.rateFeedbackId}`
                      )
                      .close()
                  }
                >
                  ✕
                </button>
              </form>
              <div className="flex items-center mt-4 mx-7">
                <div className="flex-shrink-0 rounded-full">
                  <Image
                    className="rounded-full h-[80px] w-[80px]"
                    src={`${mediaUrl(data?.companyProfileImage)}`}

                    width={100}
                    height={50}
                    alt="logo"
                  />
                </div>
                <div className="flex-1 min-w-0 ms-4">
                  <p className=" text-red-900 uppercase font-bold text-sub_header_regular dark:text-white">
                    {data?.companyName}
                  </p>
                  <p className="text-paragraph16_regular pt-2 text-placeholder_color  ">
                    Company
                  </p>
                </div>
                <div className="inline-flex items-center  text-base font-semibold text-gray-900 dark:text-white">
                  {/* <div className="flex items-center gap-2 -top-6">
                    <img src="/assets/Vector.svg" />
                    <p className="gap-2 text-gray-300 truncate text-paragraph14_medium dark:text-gray-100">
                      {data?.createdAt?.split("T")[0]}
                    </p>
                  </div> */}
                  <button
                    className={`${validateReportStatus(
                      historyStatusFunc(data?.rateValue)
                    )} py-1 px-4 rounded-full text-paragraph14_medium font-medium mb-4 mr-4 text-white`}
                  >
                    {historyStatusFunc(data?.rateValue)}
                  </button>
                </div>
              </div>

              <div className="px-8 py-6 text-left modal-content">
                <div className="flex items-center justify-between pb-3">
                  <p className="font-medium text-red-900 uppercase text-paragraph16_medium">
                    {data?.phaseName}
                  </p>
                </div>
                <div className="line-clamp-6">
                   <p className="text-justify resize-none">
                  {data?.phaseDescription}
  
                  </p>
                </div>
               
                <div>
                  {/* Rate Modal */}
                  <form
                    className="absolute flex justify-end gap-3 mt-12 bottom-10 right-10"
                    method="dialog"
                  >
                    <button
                      onClick={() =>
                        document.getElementById(`rateHistory${data?.rateFeedbackId}`).showModal()
                      }
                      className="py-2.5 px-6 rounded-md text-paragraph14_medium border border-blue-300 text-blue-500 bg-white"
                    >
                      Rate
                    </button>
                    <Link href={`/post-detail/${data?.phaseId}`}>
                      <button className="py-2.5 px-6 rounded-md text-paragraph14_medium border border-blue-300 text-blue-500 bg-white">
                        See Post
                      </button>
                    </Link>
                  </form>
                </div>
              </div>
            </div>
          </dialog>

          {/* Display CardRateHistory component when openRate is true */}
          <dialog id={`rateHistory${data?.rateFeedbackId}`} className={`modal top-0 z-20 right-80`}>
            <div className="modal-box relative bg-white w-[92vw] max-w-[447px] max-h-[85vh] p-4 shadow-around rounded-2xl border overflow-y-auto">
              <form onSubmit={handleSubmit}>
                <button
                  type="button"
                  className="absolute btn btn-sm btn-circle btn-ghost right-2 top-1"
                  onClick={() => document.getElementById(`rateHistory${data?.rateFeedbackId}`).close()}
                >
                  ✕
                </button>
                <div className="mx-8 mt-5 text-justify">
                  <h1 className="block text-2xl font-bold text-blue-500 dark:text-white">
                    SHARE YOUR FEEDBACK
                  </h1>
                  <div className="mt-7">
                    <p className="text-gray-500 text-paragraph14_medium dark:text-gray-400">
                      How satisfied are you with the company?
                    </p>
                  </div>
                  <div className="flex flex-row mt-6 ml-4 gap-7">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <img
                        key={star}
                        onClick={() => handleRatingChange(star)}
                        className="w-6 h-6 cursor-pointer"
                        src={
                          formData.rating >= star
                            ? "/assets/Star 1.svg"
                            : "/assets/Star 2.svg"
                        }
                        alt={`star ${star} icon`}
                      />
                    ))}
                  </div>
                  <div className="mt-6">
                    <p className="text-gray-500 text-paragraph14_medium dark:text-gray-400">
                      Do you have any thoughts you’d like to share?
                    </p>
                  </div>
                  <div className="mt-6">
                    <textarea
                      id="message"
                      rows="4"
                      className={`${error ? "border-red-600 border-2" : ""
                        } block p-2.5 w-full h-[186px] resize-none text-paragraph16_regular text-gray-900 bg-white rounded-lg border border-blue-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-gray-500 dark:focus:border-blue-500`}
                      placeholder="Share your comment"
                      value={formData.feedback}
                      onChange={handleFeedbackChange}
                    ></textarea>
                  </div>
                  <div>
                    <div className="flex justify-end gap-3 mt-10">
                      <button
                        onClick={() =>
                          document.getElementById(`rateHistory${data?.rateFeedbackId}`).close()
                        }
                        type="button"
                        className="py-2.5 px-6 rounded-md text-paragraph14_medium border border-blue-300 text-blue-500 bg-white"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="py-2.5 px-6 rounded-md text-paragraph14_medium border border-blue-300 text-white bg-blue-500"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </dialog>

          <div>
            <div className="max:h-20">
              <div className="flex">
                <Image
                  src={`${mediaUrl(data?.companyProfileImage)}`}
                  className="rounded-full lg:w-10 lg:h-10 2xl:w-12 ml-1 2xl:h-12"
                  width={50}
                  height={50}
                  alt={`${data?.companyName} logo`}
                />
                <div className="lg:px-3 2xl:mx-1 2xl:my-1">
                  <h3 className="font-medium uppercase text-paragraph14_medium md:text-paragraph14_regular lg:text-paragraph14_medium 2xl:text-paragraph16_regular">
                    {data?.companyName}
                  </h3>
                  <p className="text-gray-400 text-paragraph14_regular">
                    Company
                  </p>
                </div>
              </div>
            
            </div>
            <div
              className="cursor-pointer"
              onClick={() =>
                document
                  .getElementById(
                    `cardDetailfeedbackhistory${data?.rateFeedbackId}`
                  )
                  .showModal()
              }
            >
              <div className="w-full 2xl:px-2 mt-10">
                <h3 className="font-medium uppercase lg:text-paragraph16_medium  relative 2xl:bottom-9 2xl:text-paragraph18_regular">
                  {data?.phaseName}
                </h3>
                <div className="line-clamp-2 bottom-6 relative h-10 ">
                  <p className="text-paragraph14_regular  md:text-paragraph14_regular lg:text-paragraph14_regular 2xl:text-paragraph16_regular ">
                    {
                      data?.feedback?.length > 0 ? (
                        data?.feedback
                      ):(
                        <p>Don't have rate and feedback from company</p>
                      )
                    }
                    
                  </p>
                </div>


              </div>
              <div className="flex justify-between w-full lg:my-1 2xl:my-1  ">
                <div className="flex items-center text-gray-400 text-paragraph_small_regular">
                  <svg
                    className="lg:w-4 lg:h-4 2xl:w-6 2xl:h-6"
                    xmlns="http://www.w3.org/2000/svg"
                    width="1em"
                    height="1em"
                    viewBox="0 0 256 256"
                  >
                    <path
                      fill="currentColor"
                      d="M208 34h-26V24a6 6 0 0 0-12 0v10H86V24a6 6 0 0 0-12 0v10H48a14 14 0 0 0-14 14v160a14 14 0 0 0 14 14h160a14 14 0 0 0 14-14V48a14 14 0 0 0-14-14M48 46h26v10a6 6 0 0 0 12 0V46h84v10a6 6 0 0 0 12 0V46h26a2 2 0 0 1 2 2v34H46V48a2 2 0 0 1 2-2m160 164H48a2 2 0 0 1-2-2V94h164v114a2 2 0 0 1-2 2m-98-90v64a6 6 0 0 1-12 0v-54.29l-7.32 3.66a6 6 0 1 1-5.36-10.74l16-8A6 6 0 0 1 110 120m59.57 29.25L148 178h20a6 6 0 0 1 0 12h-32a6 6 0 0 1-4.8-9.6L160 142a10 10 0 1 0-16.65-11a6 6 0 1 1-10.35-6a22 22 0 1 1 36.62 24.26Z"
                    />
                  </svg>
                  <span className="w-32 px-2 2xl:text-paragraph14_regular">
                    {data?.createdAt?.split("T")[0]}
                  </span>
                </div>
                <button
                  className={`px-4 text-white ${validateReportStatus(
                    historyStatusFunc(data?.rateValue)
                  )} rounded-3xl  2xl:px-5 py-[5px]  mx-2 mr-2 lg:text-paragraph_small_medium 2xl:text-paragraph14_regular`}
                >
                  {historyStatusFunc(data?.rateValue)}
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </main>
  );
}

export default HistoryCard;
