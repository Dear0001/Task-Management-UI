import { mediaUrl } from "@/utils/mediaUrl";
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import { getReportByPhaseId } from '@/service/project_detail.service';
import ReportDetailComponentTask from './ReportDetailComponentTask';
import { format } from 'date-fns';
function TableReport({ id , companyId}) {
    const [dataReport, setDataReport] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedReport, setSelectedReport] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            const result = await getReportByPhaseId(id);
            console.log("datareport", result);
            setDataReport(result);
        };

        fetchData();
    }, [id]);
console.log("first",companyId)
    const handleOpenModal = (report) => {
        setSelectedReport(report);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedReport(null);
    };

    if (!dataReport) {
        return (
            <div className='w-full flex items-center justify-center h-[450px]'>
                <div className="border-gray-300 h-20 w-20 animate-spin rounded-full border-8 border-t-blue-600" />
            </div>
        );
    }

    return (
        <main className='h-[450px]'>
            <div className="relative overflow-x-auto shadow-sm md:rounded-t-lg ">
                <table className="md:w-full text-left rtl:text-right border border-blue-100 text-gray-500 dark:text-gray-400 snap-y">
                    <thead className="lg:text-paragraph14_medium text-gray-700 rounded-t-btn uppercase bg-blue-100 dark:bg-gray-700 dark:text-gray-400">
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
                        {dataReport?.payload ? (
                            dataReport?.payload?.map((report) => (
                                <tr key={report.id} onClick={() => handleOpenModal(report)} className="bg-white border-b md:text-paragraph14_regular dark:bg-gray-800 border-blue-100 cursor-pointer">
                                    <td scope="row" className="flex items-center px-6 py-3 text-center text-gray-900 whitespace-nowrap dark:text-white">
                                        <Image
                                            src={`${report?.userId?.avatar === null? ( report?.userId?.gender === "male"? "/assets/images/default_profile_male.svg" : (report?.userId?.gender === "female")? "/assets/images/default_profile_female.svg"  : "" ): (`${mediaUrl(report?.userId?.avatar)}`)}`}
                                            width={36}
                                            height={36}
                                            className='flex-none w-9 h-9 rounded-full object-cover'
                                            alt="Profile"
                                        />
                                        <div className="ml-2 text-center">
                                            {report?.userId?.firstName} {report?.userId?.lastName}
                                        </div>
                                    </td>
                                    <td scope="row" className="px-6 py-3 text-center text-gray-900 whitespace-nowrap dark:text-white">
                                        {report.problem}
                                    </td>
                                    <td scope="row" className="px-6 py-3 text-center text-gray-900 whitespace-nowrap dark:text-white">
                                    {format(new Date(report.createdAt), 'yyyy-MM-dd')}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <div>
                                <Image src={"assets/images/No_data_found.png"} width={30} height={30} alt="No Data Found" />
                            </div>
                        )}
                    </tbody>
                </table>
                {isModalOpen && (
                    <div className="fixed inset-0 flex items-center justify-center z-50 w-full h-full mx-auto my-auto">
                        <div
                            className="fixed inset-0 bg-black opacity-50"
                            onClick={handleCloseModal}
                        ></div>
                        <div className="bg-white rounded-[20px] z-10 w-[90vw] max-w-[600px] max-h-[85vh] overflow-y-auto">
                            <button
                                onClick={handleCloseModal}
                                className="absolute top-0 right-0 m-2 text-gray-500"
                            >
                                <div className="float-end pt-[10px] pr-[10px] opacity-50 hover:opacity-100">
                                    <img src="/assets/close.svg" alt="Close icon" />
                                </div>
                            </button>
                            <ReportDetailComponentTask datareport={selectedReport} onClose={handleCloseModal} companyId = {companyId} />
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

export default TableReport;
