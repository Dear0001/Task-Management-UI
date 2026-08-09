import React, { useState, useEffect } from "react";
import { mediaUrl } from "@/utils/mediaUrl";
import { GetAllReportById } from "@/service/Dashboard.service";
import { createRateFeedback } from "@/action/rateFeedbackeAction";
import { toast } from "react-toastify";

export default function ReportDetailComponentTask({
  onClose,
  datareport,
  companyId,
}) {
  const [formData, setFormData] = useState({
    problem: "",
    description: "",
    location: "",
    feedback: "",
    image: "",
    rating: 0,
  });

  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState(null);

  // Synchronize form data when prop changes
  useEffect(() => {
    if (datareport) {
      const attachmentUrl =
        datareport?.image ||
        datareport?.attachment ||
        datareport?.fileUrl ||
        datareport?.reportImage ||
        datareport?.attachmentUrl ||
        datareport?.attachments?.[0] ||
        "";

      setFormData((prev) => ({
        ...prev,
        problem: datareport?.problem || "",
        description: datareport?.description || "",
        location: datareport?.location || "",
        image: attachmentUrl,
      }));
    }
  }, [datareport]);

  // Fetch detail data if report ID exists
  useEffect(() => {
    const fetchData = async () => {
      try {
        const reportId = datareport?.reportId;
        if (reportId) {
          await GetAllReportById(reportId);
        }
      } catch (err) {
        console.error("Error fetching report details:", err);
        setError("Failed to fetch report details. Please try again.");
      }
    };

    fetchData();
  }, [datareport?.reportId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRatingChange = (rating) => {
    setFormData((prev) => ({
      ...prev,
      rating,
    }));
  };

  const handleCopy = () => {
    if (!formData.location) return;
    navigator.clipboard
      .writeText(formData.location)
      .then(() => {
        setIsCopied(true);
        toast.info("Location URL copied to clipboard!");
        setTimeout(() => setIsCopied(false), 2000);
      })
      .catch((err) => {
        console.error("Could not copy text: ", err);
      });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.feedback || formData.rating === 0) {
      setError("Please provide both feedback and a rating.");
      return;
    }

    const rateFeedbackData = {
      feedback: formData.feedback,
      rateValue: formData.rating,
      companyId: companyId,
      userId: datareport?.userId?.userId,
    };

    try {
      const response = await createRateFeedback(rateFeedbackData);
      if (response?.code === 201) {
        toast.success("Feedback submitted successfully!");
        if (onClose) onClose();
      } else {
        const message =
          response?.detail || "Failed to submit feedback. Please try again.";
        setError(message);
        toast.error(message);
      }
    } catch (err) {
      console.error("Error submitting feedback:", err);
      setError("Failed to submit feedback. Please try again.");
      toast.error("Failed to submit feedback. Please try again.");
    }
  };

  const truncateUrl = (url = "", length = 45) => {
    if (url.length <= length) return url;
    const start = url.slice(0, length / 2);
    const end = url.slice(-length / 2);
    return `${start}...${end}`;
  };

  const user = datareport?.userId;
  const attachmentUrl = formData.image;
  console.log("attachmentUrl", attachmentUrl);

  return (
    <main className="w-full max-w-[700px] border rounded-md bg-white shadow-md">
      <div className="w-full p-6 no-scrollbar">
        {error && (
          <div className="text-red-500 mb-4 text-sm font-medium">{error}</div>
        )}

        {/* User Header */}
        <div className="flex items-center space-x-4 mb-6">
          <img
            className="w-[60px] h-[60px] rounded-full object-cover border"
            src={mediaUrl(user?.avatar)}
            alt="Profile Avatar"
          />
          <div>
            <h2 className="text-paragraph16_medium text-black font-semibold">
              {user?.firstName || ""} {user?.lastName || ""}
            </h2>
            <p className="text-paragraph16_regular text-gray-600 text-sm">
              {user?.email || "No email provided"}
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="space-y-4">
          {/* Problem */}
          <div>
            <h3 className="text-paragraph16_medium font-bold pb-2 text-label_color">
              Problem
            </h3>
            <div className="w-full min-h-[48px] px-3 py-2 rounded-lg border-2 border-primary/30 bg-white flex items-center">
              <p className="text-paragraph16_regular">{formData.problem}</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-paragraph16_medium font-bold pb-2 text-label_color">
              Description
            </h3>
            <div className="w-full min-h-[120px] p-3 rounded-lg border-2 border-primary/30 bg-white">
              <p className="text-paragraph16_regular whitespace-pre-line">
                {formData.description}
              </p>
            </div>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-paragraph16_medium font-bold pb-2 text-label_color">
              Location
            </h3>
            <div className="flex items-center min-h-[48px] px-3 rounded-lg border-2 border-primary/30 bg-white">
              <p className="flex-grow overflow-auto no-scrollbar text-paragraph16_regular">
                {truncateUrl(formData.location)}
              </p>
              <button
                type="button"
                className="ml-2 p-1 hover:bg-gray-100 rounded transition-colors"
                onClick={handleCopy}
                title="Copy Location"
              >
                {isCopied ? (
                  <svg
                    className="w-4 h-4 text-blue-600"
                    aria-hidden="true"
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
                ) : (
                  <img
                    src="/assets/Vector copy.svg"
                    alt="Copy icon"
                    className="w-4 h-4"
                  />
                )}
              </button>
            </div>

            {attachmentUrl && (
              <div className="mt-3">
                <a
                  href={mediaUrl(attachmentUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100"
                  download
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 3v12m0 0l-4-4m4 4l4-4M4 19.5A2.5 2.5 0 006.5 22h11A2.5 2.5 0 0020 19.5v-1.5"
                    />
                  </svg>
                  Download attachment
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Rating and Feedback Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <>
            <label className="block text-paragraph16_medium font-bold pb-2 text-label_color">
              Rate My Performance
            </label>
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <img
                  key={star}
                  onClick={() => handleRatingChange(star)}
                  className="w-6 h-6 cursor-pointer transition-transform hover:scale-110"
                  src={
                    formData.rating >= star
                      ? "/assets/Star 1.svg"
                      : "/assets/Star 2.svg"
                  }
                  alt={`Star ${star}`}
                />
              ))}
            </div>
          </>

          <>
            <label className="block text-paragraph16_medium font-bold pb-2 text-label_color">
              Feedback
            </label>
            <textarea
              name="feedback"
              rows="4"
              value={formData.feedback}
              onChange={handleChange}
              className="resize-none block p-3 text-paragraph16_regular w-full rounded-lg border-2 border-primary/30 focus:border-primary outline-none"
              placeholder="Provide additional feedback..."
            ></textarea>
          </>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
