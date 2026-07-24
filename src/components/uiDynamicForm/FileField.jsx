import React from 'react';

const FileField = ({
                       handleRemoveField,
                       field,
                       handleButtonClick,
                       handleFieldChangeLabel,
                       fileInputRef,
                       handleFileChange1,
                       fileName
                   }) => {
    return (
        <div className="space-y-3 bg-blue-100 py-7 px-7 rounded-radius" key={field.id}>
            <div className="flex justify-between">
                <span className="text-black text-paragraph18_regular">
                    File Upload Question
                </span>
                <button
                    onClick={() => handleRemoveField(field.id)}
                    className="p-1 bg-blue-200 rounded-radius"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="text-primary"
                        width="1.2em"
                        height="1.2em"
                        viewBox="0 0 24 24"
                    >
                        <path
                            fill="currentColor"
                            d="M12 2.75a2.25 2.25 0 0 0-2.122 1.5a.75.75 0 0 1-1.414-.5a3.751 3.751 0 0 1 7.073 0a.75.75 0 0 1-1.415.5A2.251 2.251 0 0 0 12 2.75M2.75 6a.75.75 0 0 1 .75-.75h17a.75.75 0 0 1 0 1.5h-17A.75.75 0 0 1 2.75 6m3.165 2.45a.75.75 0 1 0-1.497.1l.464 6.952c.085 1.282.154 2.318.316 3.132c.169.845.455 1.551 1.047 2.104c.591.554 1.315.793 2.17.904c.822.108 1.86.108 3.146.108h.879c1.285 0 2.324 0 3.146-.108c.854-.111 1.578-.35 2.17-.904c.591-.553.877-1.26 1.046-2.104c.162-.814.23-1.85.316-3.132l.464-6.952a.75.75 0 0 0-1.497-.1l-.46 6.9c-.09 1.347-.154 2.285-.294 2.99c-.137.685-.327 1.047-.6 1.303c-.274.256-.648.422-1.34.512c-.713.093-1.653.095-3.004.095h-.774c-1.35 0-2.29-.002-3.004-.095c-.692-.09-1.066-.256-1.34-.512c-.273-.256-.463-.618-.6-1.303c-.14-.705-.204-1.643-.294-2.99z"
                        />
                        <path
                            fill="currentColor"
                            d="M9.425 10.254a.75.75 0 0 1 .821.671l.5 5a.75.75 0 0 1-1.492.15l-.5-5a.75.75 0 0 1 .671-.821m5.821.821a.75.75 0 0 0-1.492-.15l-.5 5a.75.75 0 0 0 1.492.15z"
                        />
                    </svg>
                </button>
            </div>
            <div className="space-y-3">
                <input
                    type="text"
                    placeholder="Question ?"
                    className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                    value={field.label}
                    onChange={(e) => handleFieldChangeLabel(field.id, e.target.value)}
                />
                <div className="flex">
                    <button
                        onClick={handleButtonClick}
                        className="px-2 py-1 bg-white border border-blue-300 rounded-radius text-primary focus:outline-none"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="2em"
                            height="2em"
                            viewBox="0 0 24 24"
                        >
                            <path
                                fill="currentColor"
                                d="M17.75 16H7.17c-2.09 0-3.95-1.53-4.15-3.61A3.998 3.998 0 0 1 7 8h12.36c1.31 0 2.5.94 2.63 2.24A2.5 2.5 0 0 1 19.5 13H9c-.55 0-1-.45-1-1s.45-1 1-1h8.75c.41 0 .75-.34.75-.75s-.34-.75-.75-.75H9.14c-1.31 0-2.5.94-2.63 2.24A2.5 2.5 0 0 0 9 14.5h10.33c2.09 0 3.95-1.53 4.15-3.61A3.993 3.993 0 0 0 19.5 6.5H7.23c-2.87 0-5.44 2.1-5.71 4.96A5.505 5.505 0 0 0 7 17.5h10.75c.41 0 .75-.34.75-.75s-.34-.75-.75-.75"
                            />
                        </svg>
                    </button>
                    <input
                        type="text"
                        placeholder={fileName || "Attachment file"}
                        className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius ml-2"
                        value={fileName}
                        readOnly
                    />
                    <input
                        type="file"
                        className="hidden"
                        ref={fileInputRef}
                        onChange={(e) => {
                            handleFileChange1(e);
                            handleFieldChangeLabel(field.id, e.target.files[0].name);
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default FileField;
