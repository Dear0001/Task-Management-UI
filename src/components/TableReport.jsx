import React, { useEffect, useState } from "react";
import Image from "next/image";
import { format } from "date-fns";
import { mediaUrl } from "@/utils/mediaUrl";
import { getReportByPhaseId } from "@/service/project_detail.service";
import ReportDetailComponentTask from "./ReportDetailComponentTask";

export default function TableReport({ id, companyId }) {
  const [dataReport, setDataReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const result = await getReportByPhaseId(id);
        setDataReport(result);
      } catch (error) {
        console.error("Error fetching report table data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

  const handleOpenModal = (report) => {
    setSelectedReport(report);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedReport(null);
  };

  // Helper function to resolve profile image URL dynamically
  const getAvatarSrc = (user) => {
    if (user?.avatar) return mediaUrl(user.avatar);
    if (user?.gender === "male")
      return "/assets/images/default_profile_male.svg";
    if (user?.gender === "female")
      return "/assets/images/default_profile_female.svg";
    return "/assets/images/default_profile_male.svg"; // Fallback default
  };

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center h-[450px]">
        <div className="border-gray-300 h-16 w-16 animate-spin rounded-full border-4 border-t-blue-600" />
      </div>
    );
  }

  const reports = dataReport?.payload || [];

  return (
    <main className="h-[450px]">
      <div className="relative overflow-x-auto shadow-sm md:rounded-t-lg">
        <table className="w-full min-w-[560px] text-left rtl:text-right border border-blue-100 text-gray-500 dark:text-gray-400">
          <thead className="lg:text-paragraph14_medium text-gray-700 uppercase bg-blue-100 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-4 text-center">
                Name
              </th>
              <th scope="col" className="px-6 py-4 text-center">
                Problem
              </th>
              <th scope="col" className="px-6 py-4 text-center">
                Date/Time
              </th>
            </tr>
          </thead>
          <tbody>
            {reports.length > 0 ? (
              reports.map((report) => (
                <tr
                  key={report.id || report.reportId}
                  onClick={() => handleOpenModal(report)}
                  className="bg-white border-b md:text-paragraph14_regular dark:bg-gray-800 border-blue-100 cursor-pointer hover:bg-blue-50/50 transition-colors"
                >
                  <td className="flex items-center justify-center px-6 py-3 text-gray-900 whitespace-nowrap dark:text-white">
                    <Image
                      src={getAvatarSrc(report?.userId)}
                      width={36}
                      height={36}
                      className="flex-none w-9 h-9 rounded-full object-cover"
                      alt="Profile"
                    />
                    <span className="ml-2 font-medium">
                      {report?.userId?.firstName || ""}{" "}
                      {report?.userId?.lastName || ""}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-center text-gray-900 whitespace-nowrap dark:text-white">
                    {report?.problem || "—"}
                  </td>
                  <td className="px-6 py-3 text-center text-gray-900 whitespace-nowrap dark:text-white">
                    {report?.createdAt
                      ? format(new Date(report.createdAt), "yyyy-MM-dd")
                      : "—"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="py-12 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <Image
                      src="/assets/images/No_data_found.png"
                      width={60}
                      height={60}
                      alt="No Data Found"
                      className="opacity-70"
                    />
                    <p className="mt-2 text-sm text-gray-500">
                      No reports found
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Modal Overlay */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
              onClick={handleCloseModal}
            />

            {/* Modal Box */}
            <div className="relative bg-white rounded-2xl z-10 w-full max-w-[650px] max-h-[90vh] overflow-y-auto shadow-xl">
              <button
                type="button"
                onClick={handleCloseModal}
                className="absolute top-3 right-3 p-2 text-gray-400 hover:text-gray-600 rounded-full transition-colors z-20"
                aria-label="Close modal"
              >
                <img
                  src="/assets/close.svg"
                  alt="Close"
                  className="w-5 h-5 opacity-60 hover:opacity-100"
                />
              </button>

              <ReportDetailComponentTask
                datareport={selectedReport}
                onClose={handleCloseModal}
                companyId={companyId}
              />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
