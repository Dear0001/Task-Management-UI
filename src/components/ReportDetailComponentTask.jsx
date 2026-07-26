import { mediaUrl } from "@/utils/mediaUrl";
import React, { useState, useEffect } from "react";
import { GetAllReportById } from "@/service/Dashboard.service";
import { createRateFeedback } from "@/action/rateFeedbackeAction";
import { toast } from "react-toastify";

export default function ReportDetailComponentTask({ onClose, datareport, companyId }) {
  const [formData, setFormData] = useState({
    problem: datareport?.problem || "",
    description: datareport?.description || "",
    location: datareport?.location || "",
    feedback: "",
    rating: 0,
  });
  console.log("iiii",companyId)

  const [toastVisible, setToastVisible] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const Id = datareport?.reportId;
        const ReportDetailbyId = await GetAllReportById(Id);
        console.log("Data ReportDetailbyId", ReportDetailbyId);
      } catch (error) {
        console.error("Error fetching report details:", error);
        setError("Failed to fetch report details. Please try again.");
      }
    };

    if (datareport?.reportId) {
      fetchData();
    }
  }, [datareport?.reportId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleRatingChange = (rating) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      rating,
    }));
  };

  const handleCopy = () => {
    navigator.clipboard
      .writeText(formData.location)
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
  console.log("hehe",datareport.userId.userId);
;
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!formData.feedback || formData.rating === 0) {
      setError("Please provide feedback and rating.");
      return;
    }

    const rateFeedbackData = {
      feedback: formData.feedback,
      rateValue: formData.rating,
      companyId: companyId,
      userId: datareport?.userId?.userId,
    };
    console.log("jjjjj",rateFeedbackData)

    try {
      const response = await createRateFeedback(rateFeedbackData);
      console.log("Feedback submitted successfully:", response);
      if (response?.code === 201) {
        toast.success("Feedback submitted successfully!");
        if (onClose) onClose();
      } else {
        const message = response?.detail || "Failed to submit feedback. Please try again.";
        setError(message);
        toast.error(message);
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      setError("Failed to submit feedback. Please try again.");
      toast.error("Failed to submit feedback. Please try again.");
    }
  };

  const truncateUrl = (url, length = 45) => {
    if (url.length <= length) return url;
    const start = url.slice(0, length / 2);
    const end = url.slice(-length / 2);
    return `${start}...${end}`;
  };

  return (
    <main className="max-w-[700px] border rounded-md bg-white">
      <div className="w-[600px] h-[870px] py-[25px] px-[25px] shadow-md no-scrollbar">
        {error && <div className="text-red-500 mb-2">{error}</div>}
        <div className="flex flex-row">
          <div className="ml-5">
            <img
              className="w-[60px] h-[60px] rounded-full"
              src={`${mediaUrl(datareport?.userId?.avatar)}`}
              alt="profile image"
            />
          </div>
          <div className="px-3">
            <h2 className="text-paragraph16_medium text-black pt-3">
              {datareport?.userId?.firstName} {datareport?.userId?.lastName}
            </h2>
            <h2 className="text-paragraph16_regular pt-1 relative bottom-1">
              {datareport?.userId?.email}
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
        <form onSubmit={handleSubmit}>
          <div className="mb-4 pl-[25px]">
            <label className="text-paragraph16_medium font-bold pb-3 text-label_color">
              Rate My Performance
            </label>
            <div className="flex space-x-2 mt-1">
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
                  alt="star icon"
                />
              ))}
            </div>
          </div>
          <div className="mb-4 pl-[25px]">
            <div className="pb-2">
              <label className="text-paragraph16_medium font-bold pb-3 text-label_color">
                Feedback
              </label>
            </div>
            <textarea
              name="feedback"
              rows="3"
              value={formData.feedback}
              onChange={handleChange}
              className="resize-none block p-2.5 h-[140px] text-paragraph16_regular w-[500px] pb-5 rounded-lg border-2 border-primary border-opacity-30 focus:border-primary dark:placeholder-gray-400 dark:text-white dark:focus:border-blue-500"
              placeholder="Provide additional feedback"
            ></textarea>
          </div>
          <div className="flex justify-end mr-[25px]">
            <button
              type="submit"
              className="w-[101px] py-2 bg-blue-500 text-white rounded-[10px] font-semibold hover:bg-blue-600"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
      {toastVisible && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white py-2 px-4 rounded">
          Location URL copied to clipboard!
        </div>
      )}
    </main>
  );
}
