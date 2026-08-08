import React, { useEffect, useState } from 'react';
import { applyPostForm } from "@/action/applyAction";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {handleUploadImage} from "@/action/Test";

const ApplyForm = ({ postId }) => {
    const [formValues, setFormValues] = useState({
        postRecruitmentId: postId?.postRecruitmentId || null,
        applyData: postId?.postData?.map(field => ({ ...field, answer: field.type === 'checkbox' ? [] : '' })) || [{}]
    });
    const [errorMessage, setErrorMessage] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = async (e, field) => {
        const { value, type, checked, files } = e.target;

        if (type === 'checkbox') {
            setFormValues(prev => {
                const updatedApplyData = prev.applyData?.map(f => {
                    if (f.label === field.label) {
                        let updatedAnswer;
    
                        if (checked) {
                            updatedAnswer = [...f.answer, value];
                        } else {
                            updatedAnswer = f.answer?.filter(ans => ans !== value);
                        }
    
                        return { ...f, answer: updatedAnswer };
                    }
    
                    return f;
                });
    
                return { ...prev, applyData: updatedApplyData };
            });
        } else if (type === 'file') {
            const formData = new FormData();
            formData.append('file', files[0]);

            try {
                const res = await handleUploadImage(formData);
                console.log('Response from uploadImage:', res);
                console.log('aaaa', res)
                if (res) {
                    console.log('fsjkdhfh', res)
                    setFormValues(prev => {
                        const updatedApplyData = prev.applyData?.map(f => {
                            if (f.label === field.label) {
                                return { ...f, answer: res };
                            }
                            return f;
                        });

                        return { ...prev, applyData: updatedApplyData };
                    });
                } else if (res?.status === 404) {
                    if (!errorMessage) {
                        toast.error(res.detail);
                    }
                } else {
                    console.log("Failed to upload the file.");
                }
            } catch (error) {
                console.error('Error uploading file:', error);
                console.log("An error occurred during file upload.");
            }
        } else {
            setFormValues(prev => {
                const updatedApplyData = prev.applyData?.map(f => {
                    if (f.label === field.label) {
                        return { ...f, answer: value };
                    }
                    return f;
                });

                return { ...prev, applyData: updatedApplyData };
            });
        }
    };

    useEffect(() => {
        if (postId) {
            setFormValues({
                ...formValues,
                postRecruitmentId: postId.postRecruitmentId,
                applyData: postId.postData.map(field => ({ ...field, answer: field.type === 'checkbox' ? [] : '' }))
            });
        }
    }, [postId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;
    
        setLoading(true);
        console.log('Form submitted with values:', formValues);
    
        const formattedApplyData = formValues.applyData.map(field => ({
            id: field.id,
            type: field.type,
            label: field.label,
            answer: field.answer,
            options: field.options || [],
        }));
    
        const formData = {
            createdAt: new Date().toISOString().slice(0, 10),
            applyData: formattedApplyData,
            postRecruitmentId: formValues.postRecruitmentId || 0,
        };
    
        try {
            const postRecruited = await applyPostForm(formData);
            if (postRecruited?.code === 201) {
                setErrorMessage("");
                setFormValues({
                    postRecruitmentId: postId?.postRecruitmentId || null,
                    applyData: postId?.postData?.map(field => ({ ...field, answer: field.type === 'checkbox' ? [] : '' })) || [{}],
                });
                document.getElementById(`recruitment${postId?.postRecruitmentId}`).close();
                toast.success(postRecruited?.message || "Application submitted successfully!");
            } else {
                const message = postRecruited?.detail || "Failed to submit application. Please try again.";
                setErrorMessage(message);
                toast.error(message);
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            setErrorMessage("An error occurred during submission.");
            toast.error("An error occurred during submission.");
        } finally {
            setLoading(false);
        }
    };
    


    return (
        <>
            <button
                className="w-[98px] h-[32px] flex items-center my-4 justify-center text-paragraph14_medium text-white bg-primary rounded-[50px] px-3 py-1"
                onClick={() => document.getElementById(`recruitment${postId?.postRecruitmentId}`).showModal()}
            >
                Apply
            </button>
            <dialog id={`recruitment${postId?.postRecruitmentId}`} className="modal">
                <div className="modal-box no-scrollbar max-w-[600px] relative top-[25px]">
                    <div className="px-10 bg-white shadow-none rounded-radius">
                        <h1 className="flex justify-start w-full mt-5 font-bold text-sub_header_regular text-primary">
                            Apply Form
                        </h1>
                        <p className="flex mt-5 font-normal text-black text-paragraph16_regular text-start">
                            {postId?.applicationTitle}
                        </p>
                        <hr className="mt-7 border-primary opacity-30" />
                        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
                        <form onSubmit={handleSubmit}>
                        <div className="w-full">
                                <div className="w-[100%] pt-4 overflow-y-auto">
                                    {postId && postId.postData.map((field) => renderFormField(field, formValues, handleChange, fieldErrors))}
                                </div>
                                <div className="flex items-center justify-end gap-2 py-3">
                                    <div className="self-end m-0 modal-action">
                                        <button
                                            type="button"
                                            onClick={() => document.getElementById(`recruitment${postId?.postRecruitmentId}`).close()}
                                            className="px-6 py-3 bg-white border rounded-radius text-paragraph14_medium text-gray_slate border-primary border-opacity-30 hover:bg-white"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                    <button
                                        type="submit"
                                        className="px-6 py-3 font-bold text-white bg-primary hover:bg-blue-500 border-1 hover:cursor-pointer text-paragraph14_medium bottom-9 rounded-radius"
                                        disabled={loading}
                                    >
                                        {/* {loading ? 'Loading...' : 'Apply'} */}
                                        {loading ? (
                                               <div className="flex">
                                               <svg
                                                 className="animate-spin h-5 w-5 text-current relative right-2"
                                                 fill="none"
                                                 viewBox="0 0 24 24"
                                                 xmlns="http://www.w3.org/2000/svg"
                                               >
                                                 <circle
                                                   className="opacity-25"
                                                   cx="12"
                                                   cy="12"
                                                   r="10"
                                                   stroke="currentColor"
                                                   strokeWidth="4"
                                                 />
                                                 <path
                                                   className="opacity-75"
                                                   d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                   fill="currentColor"
                                                 />
                                               </svg>
                                               Apply
                                             </div>
                                        ):(
                                            <div>Apply</div>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </dialog>
        </>
    );
};

const renderFormField = (field, formValues, handleChange, fieldErrors) => {
    const fieldValue = formValues.applyData.find(f => f.label === field.label)?.answer || [];
    const errorMessage = fieldErrors[field.label];
    switch (field.type) {
        case 'text':
            return (
                <div key={field.label} className="pb-4">
                    <label htmlFor={field.label} className="text-label_color text-start">
                        {field.label}
                    </label>
                    <input
                        type="text"
                        id={field.label}
                        name={field.label}
                        value={fieldValue}
                        placeholder={field.label}
                        
                        onChange={(e) => handleChange(e, field)}
                        className="pl-[15px] mt-2 border-primary font-normal border-opacity-30 text-black border w-[470px] h-[54px] rounded-radius"
                    />
                    {errorMessage && <p className="text-red-500">{errorMessage}</p>}
                </div>
            );
        case 'radio':
            return (
                <div key={field.label} className="pb-4">
                    <label className="text-label_color text-start ">{field.label}</label>
                    <div className="flex flex-col pb-3 mt-2 space-y-2">
                        {field.options.map((option, index) => (
                            <label key={option} className="flex items-center pl-2 space-x-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name={field.label}
                                    value={option}
                                    checked={fieldValue === option}
                                    validateNoLeadingTrailingSpaces
                                    onChange={(e) => handleChange(e, field)}
                                    className="w-[29px] h-[29px] rounded-full border-primary border-opacity-30 form-radio text-primary focus:ring-primary"
                                />
                                <span className="border flex items-center pl-4 border-primary border-opacity-30 w-[92%] h-[54px] rounded-radius font-normal text-black">
                                    {option}
                                </span>
                            </label>
                        ))}
                    </div>
                    {errorMessage && <p className="text-red-500">{errorMessage}</p>}
                </div>
            );
        case 'checkbox':
            return (
                <div key={field.label} className="pb-4">
                    <label className="text-label_color text-start">{field.label}</label>
                    <div className="flex flex-col pb-3 mt-2 space-y-2">
                        {field.options.map((option, index) => (
                            <label key={option} className="flex items-center pl-2 space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name={option}
                                    value={option}
                                    checked={fieldValue.includes(option)}
                                    validateNoLeadingTrailingSpaces
                                    onChange={(e) => handleChange(e, field)}
                                    className="w-[29px] h-[29px] rounded-lg border-primary border-opacity-30 form-checkbox text-primary focus:ring-primary"
                                />
                                <span className="border flex items-center pl-4 border-primary border-opacity-30 w-[92%] h-[54px] rounded-radius font-normal text-black">
                                    {option}
                                </span>
                            </label>
                        ))}
                    </div>
                    {errorMessage && <p className="text-red-500">{errorMessage}</p>}
                </div>
            );
        case 'date':
            return (
                <div key={field.label} className="pb-4">
                    <label className="text-label_color text-start">{field.label}</label>
                    <input
                        type="date"
                        className="pl-[15px] mt-2 border border-primary font-normal border-opacity-30 w-[470px] h-[54px] rounded-radius text-black"
                        value={fieldValue}
                        onChange={(e) => handleChange(e, field)}
                    />
                    {errorMessage && <p className="text-red-500">{errorMessage}</p>}
                </div>
            );
        case 'file':
            return (
                <div key={field.label} className="pb-4">
                    <label className="text-label_color text-start">{field.label}</label>
                    <div className="relative mt-2">
                        <div className="absolute z-10 inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" className='text-gray-500 w-[24px] h-[24px]'
                                 viewBox="0 0 24 24">
                                <path fill="currentColor"
                                      d="M11 16V7.85l-2.6 2.6L7 9l5-5l5 5l-1.4 1.45l-2.6-2.6V16zm-5 4q-.825 0-1.412-.587T4 18v-3h2v3h12v-3h2v3q0 .825-.587 1.413T18 20z"/>
                            </svg>
                        </div>
                        <input
                            type="text"
                            id="upload"
                            value={fieldValue}
                            className="relative bg-white border-opacity-30 border border-primary text-gray-800 text-paragraph16_regular rounded-lg block w-full h-[54px] ps-12 p-2.5 dark:placeholder-gray-400 dark:text-white"
                            placeholder="Upload"
                            readOnly
                        />
                        <input
                            type="file"
                            id="upload"
                            className="absolute border-opacity-30 top-0 opacity-0 bg-red-50 border border-primary text-gray-800 text-paragraph16_regular rounded-lg w-full h-[54px] ps-12 p-2.5 dark:placeholder-gray-400 dark:text-white"
                            onChange={(e) => handleChange(e, field)}
                        />
                    </div>
                </div>
            );
        default:
            return null;
    }
};

export default ApplyForm;
