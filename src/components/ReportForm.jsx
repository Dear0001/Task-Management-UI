'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { handleReport } from '@/components/handleReport';
import { toast } from 'react-toastify';

export default function ReportForm({ IdPhase }) {
  const [Loading ,setLoading] = useState(false);
  const { register, handleSubmit,reset, formState: { errors } } = useForm();

  
  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const res = await handleReport(IdPhase, data);
      console.log("hello",res)
      if (res?.code === 201) {
        reset();
        document.getElementById(`report_form${IdPhase}`).close(); // Close the modal on successful submission
        toast.success("Report bug successfully!");
      } else {
        toast.error(res?.detail || "Failed to report bug. Please try again.");
      }
    } catch (error) {
      toast.error("Failed to report bug. Please try again.");
      console.error('Error reporting bug:', error);
    } finally {
      setLoading(false);
    }
  };
  const validateNoLeadingTrailingSpaces = (value) => {
    if (value.trim() === '') {
      return 'Field cannot contain only spaces';
    }
    return true;
  };

  return (
    <main>
      <label onClick={() => document.getElementById(`report_form${IdPhase}`).showModal()} className="cursor-pointer">
        <div className="w-[98px] h-[31px] text-paragraph14_medium text-white flex items-center transition hover:bg-blue-700 justify-center bg-primary rounded-[50px]">
          <h1>Report Bug</h1>
        </div>
      </label>
      <dialog id={`report_form${IdPhase}`} className="modal">
        <div className="modal-box max-w-[600px] py-[35px] px-[48px] bg-white rounded-radius shadow-md no-scrollbar">
          <h1 className="pb-5 font-bold text-sub_header_regular text-primary">Report</h1>
          <p className="pb-5 font-medium text-paragraph14_regular text-label_color">
            Please provide a detailed report of the specific bug, including all relevant details, in the space provided below.
          </p>
          <hr className="w-full h-5 pb-5 text-gray-500 border-1" />
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="pb-5">
              <div className="pb-3 font-medium text-paragraph16_regular text-label_color">Problem</div>
              <input
                name="problem"
                type="text"
                placeholder="What does the problem bug cause"
                className="border-primary border-opacity-30 w-full h-[54px] text-black rounded-radius font-medium text-paragraph14_regular"
                {...register('problem', { required: 'Problem is required' ,
                  validate:validateNoLeadingTrailingSpaces
                })}
              />
              {errors.problem && <p className="text-red-500">{errors.problem.message}</p>}
            </div>
            <div className="pb-5">
              <h1 className="pb-3 font-medium text-paragraph16_regular text-label_color">Location</h1>
              <input
                type="text"
                name="location"
                placeholder="Location of the bug"
                className="text-paragraph14_regular font-medium text-black border-primary border-opacity-30 w-full h-[54px] rounded-radius"
                {...register('location', { required: 'Location is required',
                   validate:validateNoLeadingTrailingSpaces
                 })}
              />
              {errors.location && <p className="text-red-500">{errors.location.message}</p>}
            </div>
            <div className="pb-5">
              <h1 className="pb-3 font-medium text-paragraph16_regular text-label_color">Description</h1>
              <textarea
                id="message"
                name="description"
                rows="4"
                {...register('description',{                
                 validate:validateNoLeadingTrailingSpaces
                }       
                )}
                className="resize-none block h-[165px] p-2.5 text-black w-full text-paragraph14_regular pb-5 font-medium rounded-lg border-primary border-opacity-30 focus:border-primary dark:placeholder-gray-400 dark:text-black dark:focus:border-blue-500"
                placeholder="Detail of the bug..."

              ></textarea>
            </div>
            <div className="flex justify-end right-[49.1px] gap-2 top-5">
              <button
                type="button"
                className="px-6 py-3 font-bold bg-white border-2 cursor-pointer text-gray_slate rounded-radius text-paragraph14_medium"
                onClick={() => document.getElementById(`report_form${IdPhase}`).close()}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 font-bold text-white border-2 cursor-pointer bg-primary left-20 rounded-radius text-paragraph14_medium"
                disabled={Loading}
              >
                {Loading?(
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
                     Report
                   </div>
                ):(
                  <div>Report</div>
                )}
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </main>
  );
}
