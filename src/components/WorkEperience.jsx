"use client";
import { updateuserExperienceAction } from "@/action/userAction";
import React, { useEffect, useState } from "react";
import { z } from "zod";

function WorkExperience({ props }) {
  const [experienceData, setExperienceData] = useState({
    Company: "",
    Position: "",
    Description: "",
    Academicyear: "",
  });

  const [errors, setErrors] = useState({});
  const [allExperienceData, setAllExperienceData] = useState([]);

  const experienceSchema = z.object({
    Company: z.string().regex(/^\S.*$/, { message: "Company is required" }),
    Position: z.string().regex(/^\S.*$/, { message: "Position is required" }),
    Description: z.string().regex(/^\S.*$/, { message: "Description is required" }),
    Academicyear: z.string().regex(/^\S.*$/, { message: "Academic year is required" }),
  });


  useEffect(() => {
    setAllExperienceData(props);
  }, [props]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExperienceData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleUpdateUserExperience = async (e) => {
    e.preventDefault();

    try {
      experienceSchema.parse(experienceData);
      setErrors({});

      const updatedExperienceData = allExperienceData ? [...allExperienceData, experienceData] : [experienceData];
      await updateuserExperienceAction(updatedExperienceData);

      // Reset form and close modal
      setExperienceData({ Company: "", Position: "", Description: "", Academicyear: "" });
      document.getElementById("workExperience").close();

      // Refresh the page
      window.location.reload();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors = error.flatten().fieldErrors;
        setErrors(fieldErrors);
      } else {
        console.error("Failed to update experience:", error);
        alert("Failed to update experience");
      }
    }
  };
  console.log("Errorrrerrr",errors.Company)
  return (
      <main>
        <div>
          <button
              className="bg-blue-500 text-white text-4xl rounded-full w-7 h-7 flex items-center justify-center hover:bg-blue-700 transition"
              onClick={() => document.getElementById("workExperience").showModal()}
          >
            <p className="text-[25px]">+</p>
          </button>
        </div>
        <dialog id="workExperience" className="modal">
          <div className={`bg-white overflow-y-auto w-[90vw] max-w-[600px] ${errors?.Company? 'max-h-[768px]': 'max-h-[668px]' } mx-auto p-4 shadow-around rounded-2xl border`} >
            <div className="p-4 sm:p-7">
              <div className="text-center">
                <h1 className="block text-2xl font-bold text-blue-500 dark:text-white">
                  Work Experience
                </h1>
              </div>

              <div className="mt-7 mx-6">
                <div>
                  <div className="grid gap-y-4">
                    <div>
                      <label
                          htmlFor="Academicyear"
                          className="block text-sm font-bold ml-1 mb-2 dark:text-white"
                      >
                        Year
                      </label>
                      <input
                          type="text"
                          id="Academicyear"
                          name="Academicyear"
                          value={experienceData.Academicyear}
                          onChange={handleChange}
                          className="shadow-sm bg-white border border-blue-300 text-blue-900 text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-[54px] p-3 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                          placeholder="Year"
                      />
                      {errors.Academicyear && <p className="text-red-500 text-sm">{errors.Academicyear}</p>}
                    </div>
                    <div>
                      <label
                          htmlFor="Position"
                          className="block text-sm font-bold ml-1 mb-2 dark:text-white"
                      >
                        Position
                      </label>
                      <input
                          type="text"
                          id="Position"
                          name="Position"
                          value={experienceData.Position}
                          onChange={handleChange}
                          className="shadow-sm bg-transparent border border-blue-300 text-blue-900 text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-[54px] p-2.5 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                          placeholder="Developer"
                      />
                      {errors.Position && <p className="text-red-500 text-sm">{errors.Position}</p>}
                    </div>
                    <div>
                      <label
                          htmlFor="Company"
                          className="block text-sm font-bold ml-1 mb-2 dark:text-white"
                      >
                        Company
                      </label>
                      <input
                          type="text"
                          id="Company"
                          name="Company"
                          value={experienceData.Company}
                          onChange={handleChange}
                          className="shadow-sm bg-transparent border border-blue-300 text-blue-900 text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-[54px] p-2.5 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                          placeholder="Company"
                      />
                      {errors.Company && <p className="text-red-500 text-sm">{errors.Company}</p>}
                    </div>
                    <div>
                      <label
                          htmlFor="Description"
                          className="block text-sm font-bold ml-1 mb-2 dark:text-white"
                      >
                        Description
                      </label>
                      <textarea
                          id="Description"
                          name="Description"
                          rows="4"
                          value={experienceData.Description}
                          onChange={handleChange}
                          className="no-scrollbar resize-none block p-2.5 w-full h-[142px] text-paragraph16_regular bg-white rounded-lg border border-blue-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-gray-500 dark:focus:border-blue-500"
                          placeholder="Your description"
                      ></textarea>
                      {errors.Description && <p className="text-red-500 text-sm">{errors.Description}</p>}
                    </div>
                    <div>
                      <form
                          className="mt-2 gap-3 flex justify-end"
                          onSubmit={handleUpdateUserExperience}
                      >
                        <button
                            type="button"
                            className="py-3 px-6 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray-800"
                            onClick={() => document.getElementById("workExperience").close()}
                        >
                          Cancel
                        </button>
                        <button
                            type="submit"
                            className="py-3 px-6 rounded-lg text-paragraph14_medium font-medium text-white bg-blue-600"
                        >
                          Create
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      </main>
  );
}

export default WorkExperience;
