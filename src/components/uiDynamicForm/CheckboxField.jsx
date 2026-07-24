import React from 'react';

const CheckboxField = ({handleRemoveField, field, handleAddOption,handleOptionChange, handleRemoveOption, handleFieldChangeLabel }) => {
    console.log(field.label);
    return (
        <div className="space-y-3 bg-blue-100 py-7 px-7 rounded-radius" key={field.id}>
            <div className="flex justify-between">
                              <span className="text-black text-paragrqph18_regular">
                                Text Question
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
                    placeholder={field.label ? field.label : "Question ?"}
                    onChange={(e) => handleFieldChangeLabel(field.id, e.target.value)}
                    className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                />
                <div className="flex justify-end my-2">
                    <button
                        type="button"
                        onClick={() => handleAddOption(field.id)}
                        className="flex items-center rounded text-primary"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="1em"
                            height="1em"
                            viewBox="0 0 32 32"
                        >
                            <path
                                fill="currentColor"
                                d="M16.25 3c.69 0 1.25.56 1.25 1.25V15h10.75a1.25 1.25 0 1 1 0 2.5H17.5v10.75a1.25 1.25 0 1 1-2.5 0V17.5H4.25a1.25 1.25 0 1 1 0-2.5H15V4.25c0-.69.56-1.25 1.25-1.25"
                            />
                        </svg>
                        <span className="pl-1">Add more</span>
                    </button>
                </div>
                {field.options.map((option) => (
                    <div
                        key={option.id}

                        className="flex items-center mb-2 space-x-2"
                    >
                        <input
                            type="checkbox"
                            className="p-3 border border-blue-200 rounded-md"
                        />
                        <input
                            type="text"
                            placeholder="Option"
                            value={option.value}
                            onChange={(e) =>
                                handleOptionChange(
                                    field.id,
                                    option.id,
                                    e.target.value
                                )
                            }
                            className="block w-full p-2 border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                        />
                        {field.options.length > 1 && (
                            <button
                                type="button"
                                onClick={() =>
                                    handleRemoveOption(field.id, option.id)
                                }
                                className="text-red-600 rounded"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="2em"
                                    height="2em"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        fill="currentColor"
                                        d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"
                                    />
                                </svg>
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CheckboxField;