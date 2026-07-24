import React from 'react';
import Image from 'next/image';

const FormDetailTaskViewByDeveloper = ({ files, handleFileUpload, removeFile, handleTurnInClick, isSubmitting }) => (
   
    <div className="flex flex-col px-8 py-10 rounded-3xl border border-solid border-neutral-300 w-full lg:w-[323px] mt-10 lg:mt-[245px]" style={{ height: 'fit-content' }}>
        <h3 className="text-2xl font-semibold leading-5 text-black">Your work</h3>
        <div className="flex flex-col justify-center mt-5" style={{ maxHeight: 'calc(100vh - 245px)' }}>
            {files.map((file, index) => (
                <div key={index} className="flex gap-5 justify-between px-3 py-px mb-3 bg-white rounded-xl border border-solid border-stone-300 transition transform duration-150 w-full sm:w-[257px]">
                    <div className="flex gap-1.5 items-center">
                        <div className="flex justify-center items-center self-stretch my-auto">
                            <Image alt="file icon" height={28} width={30} loading="lazy" src={file.icon} className="w-12 aspect-[1.14]" />
                        </div>
                        <div className="shrink-0 self-stretch w-px border border-solid bg-stone-300 border-stone-300 h-[61px]" />
                        <div className="flex flex-col self-stretch my-auto">
                            <div className="text-base text-neutral-600 max-w-[135px] overflow-hidden truncate">{file.name}</div>
                            <div className="mt-2.5 text-sm leading-5 text-neutral-500 text-opacity-80 max-w-[135px] overflow-hidden truncate">{file.type.toUpperCase()}</div>
                        </div>
                    </div>
                    <Image
                        onClick={() => removeFile(index)}
                        alt="remove file"
                        height={18.99}
                        width={20.14}
                        src="/assets/icons/Close_round.svg"
                        className="cursor-pointer transition transform duration-150 active:scale-95"
                    />
                </div>
            ))}
        </div>
        <input
            type="file"
            accept=".pdf,.doc,.docx,.txt,.rtf,.jpg,.jpeg,.png,.ppt,.pptx,.xls,.xlsx,.zip,.rar,.svg"
            multiple
            style={{ display: "none" }}
            onChange={handleFileUpload}
            id="fileInput"
        />
        <label
            htmlFor="fileInput"
            className="flex gap-4 justify-center text-center items-center py-2 mt-2 text-base font-semibold text-white rounded border border-gray-200 border-solid cursor-pointer transition transform duration-150 active:scale-95"
        >
            <Image height={23.4} width={24} src="/assets/icons/Add.svg" alt="add file"/>
            <span className="text-primary">Add or create</span>
        </label>
        <button
            onClick={handleTurnInClick} 
            className={`justify-center text-center items-center px-16 py-2 mt-4 text-base font-semibold text-white bg-blue-500 rounded border border-gray-200 border-solid transition transform duration-150 active:scale-95 ${isSubmitting ? 'animate-fade-out' : ''}`}
        >
           {isSubmitting ? "Submitting..." : "Submit"}
        </button>
    </div>
);

export default FormDetailTaskViewByDeveloper;
