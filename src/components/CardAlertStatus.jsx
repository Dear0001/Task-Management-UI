'use client'
import { updatePhaseType } from "@/service/project_detail.service";
import React, { useEffect, useState } from "react";

function CardAlertStatus({ parentFunction, data }) {
    const [status, setStatus] = useState(data?.isPrivate);

    console.log("DDDSKDS",data)
    const handleChangeStatus = async () => {
        const newStatus = !status;
        setStatus(newStatus);
        console.log("FIFI",newStatus,data.phaseId)

        try {
            const res = await updatePhaseType(data.phaseId, newStatus);
            parentFunction(newStatus);
            console.log("UpdateTYpe",res)
        } catch (error) {
            console.error("Failed to update phase type:", error);
            setStatus(status);
        }
    };

    useEffect(() => {
        parentFunction(status);
    }, [status, parentFunction]);

    return (
        <div>
            <div className="flex gap-1">
                <div className={` ${status ? "bg-orange-600 hover:bg-orange-800" : "bg-green-600 hover:bg-green-800"} text-paragraph14_medium px-[11px] rounded-[5px] text-white`}>
                    {status ? "Private" : "Public"}
                </div>
                <button className={`rounded-md w-[24px] h-[23px] flex items-center justify-center transition ${status ? "bg-orange-600 hover:bg-orange-800" : "bg-green-600 hover:bg-green-800"}`} onClick={() => document.getElementById('cardAlertStatue').showModal()}>
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12.8793 4.67837L13.2292 4.32122L13.5864 4.67114L13.2365 5.02829L12.8793 4.67837ZM4.13489 5.26779C3.85876 5.27062 3.63263 5.04906 3.62981 4.77293C3.62698 4.4968 3.84854 4.27067 4.12467 4.26785L4.13489 5.26779ZM10.8722 2.01186L13.2292 4.32122L12.5294 5.03551L10.1723 2.72616L10.8722 2.01186ZM13.2365 5.02829L10.9271 7.38535L10.2128 6.68551L12.5222 4.32844L13.2365 5.02829ZM12.8844 5.17834L4.13489 5.26779L4.12467 4.26785L12.8742 4.17839L12.8844 5.17834Z" fill="white" />
                        <path d="M1.26214 9.46407L0.904986 9.11415L0.555066 9.4713L0.912215 9.82122L1.26214 9.46407ZM10.0168 9.87459C10.2929 9.87177 10.5145 9.64563 10.5117 9.36951C10.5088 9.09338 10.2827 8.87182 10.0066 8.87464L10.0168 9.87459ZM3.21434 6.75708L0.904986 9.11415L1.61928 9.81399L3.92864 7.45693L3.21434 6.75708ZM0.912215 9.82122L3.26928 12.1306L3.96912 11.4163L1.61206 9.10692L0.912215 9.82122ZM1.26725 9.96404L10.0168 9.87459L10.0066 8.87464L1.25702 8.9641L1.26725 9.96404Z" fill="white" />
                    </svg>
                </button>
            </div>
            <dialog id="cardAlertStatue" className="modal">
                <div className="absolute bg-white w-[440px] h-[270px] p-4 shadow-around top-60 rounded-2xl border left-[40%]">
                    <div className="flex flex-col items-center pb-10">
                        <img className="mt-2" src="/assets/crisis_6013702 1.svg" />
                        <h5 className="mt-6 mb-1 text-xl font-medium text-blue-600 dark:text-white">Change the status </h5>
                        <span className="text-sm text-gray-500 dark:text-gray-400">You are about to change this phase to {status ? "Public" : "Private"}</span>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Are you sure?</p>
                        <div>
                            <form className="flex w-full mt-6 md:mt-6 gap-5" action="" method="dialog">
                                <button className="py-3 px-6 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray-800">
                                    Cancel
                                </button>
                                <button onClick={handleChangeStatus} className="py-3 px-6 rounded-lg text-paragraph14_medium font-medium text-white bg-blue-600">
                                    Confirm
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </dialog>
        </div>
    )
}

export default CardAlertStatus;
