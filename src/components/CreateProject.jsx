"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { createProjectAction } from "@/action/myProjectAction";
import Image from "next/image";
import { toast} from "react-toastify";
import { isCompanyAdminRole } from "@/utils/roleUtils";
export default function CreateProject({ members, companyId, currentUserId }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [create, setCreate] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const filtered = (members ?? []).filter(
      (member) =>
        member?.userId != null &&
        !isCompanyAdminRole(member.roleName) &&
        (member.firstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          member.lastName?.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    setFilteredMembers(filtered);
  }, [searchQuery, members]);

  const handleCheckboxChange = (memberId, memberName) => {
    if (selectedMemberId === memberId) {
      setSelectedMemberId(null);
      setSearchQuery("");
    } else {
      setSelectedMemberId(memberId);
      setSearchQuery(memberName);
    }
    setDropdownOpen(false);
  };

  const handleSearchChange = (event) => {
    const { value } = event.target;
    setSearchQuery(value);
    setDropdownOpen(!!value.trim());
  };

  const handleSearchInputFocus = () => {
    setDropdownOpen(true);
  };
  const validateNoLeadingTrailingSpaces = (value) => {
    if (value.trim() === '') {
      return 'Field cannot contain only spaces';
    }
    return true;
  };
  const onSubmit = async (data) => {
    const managerId = selectedMemberId;
    if (!managerId) {
      toast.warning("Please select a project manager.", { position: "top-center" });
      return;
    }
    const projectData = {
      projectName: data.projectName,
      description: data.description?.trim() || "No description",
      companyId: Number(companyId),
      projectMangerId: Number(managerId),
    };
    try {
      setLoading(true)
      const response = await createProjectAction(projectData);
      console.log(response);
      if (response?.code === 201) {
        toast.success("The project was created successfully.", {
          position: "top-center",
          role: "alert",
        });
        reset();
        setSelectedMemberId(null);
        setSearchQuery("");
        setDropdownOpen(false);
        document.getElementById("create_project").close();
        setCreate();
      } else {
        toast.warning(response?.message || "The project could not be created.", {
          position: "top-center",
          role: "alert",
        });
      }
      setLoading(false);
    } catch (error) {
      console.error("Failed to create project:", error);
      toast.warning("The project could not be created.", { position: "top-center", role: "alert" });
      setLoading(false);
    }
  };

  return (
    <>
      
      <main>
 
        <div>
          <button
          className="btn bg-white hover:bg-white lg:py-2 md:w-36 md:h-[10px] 2xl:py-3 md:text-paragraph14_medium lg:w-[140px] 2xl:w-[140px] 2xl:h-8 2xl:text-paragraph14_medium lg:h-8 lg:text-paragraph14_medium border-none text-primary"
          onClick={() => document.getElementById("create_project").showModal()}
        >
          Create Project
        </button>
        <dialog id="create_project" className="modal">
          <div className="modal-box h-fit w-[700px] no-scrollbar relative">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="left-[30%] bg-white shadow-none top-48 rounded-radius">
                <h1 className="text-primary font-bold text-sub_header_regular mt-4 mx-2">
                  Create Project
                </h1>
                <div className="mt-5">
                  <div className="pb-5 mx-2 top-5 relative">
                    <h1 className="text-paragraph16_medium pb-5 text-label_color">
                      Title
                    </h1>
                    <input
                      type="text"
                      id="projectName"
                      name="projectName"
                      placeholder="Enter project title"
                      className="text-paragraph16_regular pl-[28px] border-1 border-primary border-opacity-30  w-[450px] h-[54px] rounded-radius"
                      {...register("projectName", {
                        required: "Title is required",
                        validate:validateNoLeadingTrailingSpaces
                      })} y
                    />
                    {errors.projectName && (
                      <p className="text-red-600">{errors.projectName.message}</p>
                    )}
                  </div>
                  <div className="top-7 relative mx-2">
                    <div className="text-paragraph16_medium pb-5 text-label_color">
                      Project manager
                    </div>
                    <input
                      type="text"
                      placeholder="Search project manager"
                      className="pl-[49px] border border-primary border-opacity-30 w-[450px] h-[54px] rounded-radius text-paragraph16_regular"
                      onChange={handleSearchChange}
                      onFocus={handleSearchInputFocus}
                      value={searchQuery}
                      required
                    />
                    <img
                      className="bottom-10 relative pl-[16px]"
                      src="/assets/images/Search.svg"
                      alt="Search Icon"
                    />
                    <details className="dropdown" open={dropdownOpen}>
                      <summary className="m-1 btn hover:bg-white no-animation bg-white shadow-none border-none transform-none">
                        <img
                          className="bottom-[80px] relative hidden pl-[400px] cursor-pointer"
                          src="/assets/images/Expand_down_light.svg"
                          alt="Expand down"
                        />
                      </summary>
                      {dropdownOpen && (
                        <ul>
                          <li
                            className="relative flex flex-col py-3 px-4 shadow menu dropdown-content z-[1] bg-base-100 rounded-box w-[451px] top-[-25px] max-h-[150px] overflow-y-auto"
                            style={{
                              display: "block",
                            }}
                          >
                            {filteredMembers?.length > 0 ? (
                              filteredMembers?.map((member) => (
                                <div
                                  key={member?.userId}
                                  className="bg-white border mx-2 rounded-radius border-secondary my-1 hover:bg-white"
                                >
                                  {console.log("MemberSSSD", member)}
                                  <div className="flex items-center">
                                    <div className="inline-flex items-center">
                                      <label
                                        className="relative flex cursor-pointer items-center hover:bg-none p-3"
                                        htmlFor={`checkbox-${member.userId}`}
                                        data-ripple-dark="true"
                                      >
                                        <input
                                          type="checkbox"
                                          className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-md border border-gray-500 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity"
                                          checked={
                                            selectedMemberId === member.userId
                                          }
                                          id={`checkbox-${member.userId}`}
                                          onChange={() =>
                                            handleCheckboxChange(
                                              member.userId,
                                              `${member.firstName} ${member.lastName}`
                                            )
                                          }
                                        />
                                        <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-white opacity-0">
                                          <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-3.5 w-3.5"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                            stroke="currentColor"
                                            strokeWidth="1"
                                          >
                                            <path
                                              fillRule="evenodd"
                                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                              clipRule="evenodd"
                                            ></path>
                                          </svg>
                                        </div>
                                      </label>
                                    </div>
                                    <div className="avatar flex items-center">
                                      <div className="w-10 rounded-full mr-2">
                                        <Image
                                          width={10}
                                          height={10}
                                          src={`${member?.avatar === null
                                            ? member?.gender === "male"
                                              ? "/assets/images/default_profile_male.svg"
                                              : member?.gender === "female"
                                                ? "/assets/images/default_profile_female.svg"
                                                : ""
                                            : `${mediaUrl(member?.avatar)}`
                                            }`}
                                          alt={`${member.firstName} ${member.lastName}`}
                                        />
                                      </div>
                                      <span>{`${member.firstName} ${member.lastName}`}</span>
                                    </div>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <li className="my-10 px-40 text-paragraph16_medium bold border-secondary ">
                                No member
                              </li>
                            )}
                          </li>
                        </ul>
                      )}
                    </details>
                  </div>
                  <div className="bottom-6 mx-2 relative">
                    <h1 className="text-paragraph16_medium pb-5 text-label_color">
                      Description
                    </h1>
                    <textarea
                      id="message"
                      rows="4"
                      className="pl-[28px] block h-[165px] p-2.5 w-[450px] no-scrollbar resize-none text-paragraph16_regular pb-5 rounded-lg border border-primary border-opacity-30 focus:ring-blue-500 dark:bg-gray-100 dark:border-gray-100 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-primary focus:outline-[1px]"
                      placeholder="Write description about project"
                      {...register("description", {
                        validate:validateNoLeadingTrailingSpaces
                      })}
                    ></textarea>
                    {errors.description && (
                      <p className="text-red-600">{errors.description.message}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-end gap-2 pr-2 relative mt-4">
                    <div className="modal-action self-end m-0">
                      <button
                        onClick={() =>
                          document.getElementById("create_project").close()
                        }
                        type="reset"
                        className="py-3 rounded-radius px-6 bg-white border cursor-pointer border-primary border-opacity-30 hover:bg-white text-paragraph14_medium text-gray-700"
                      >
                        Close
                      </button>
                      <button
                        type="submit"
                        className="py-3 rounded-radius px-6 bg-primary border-none cursor-pointer text-white hover:bg-primary hover:text-white text-paragraph14_medium flex "
                        disabled={create}
                      // onClick={() => setCreate(true)}

                      >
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
                            Save
                          </div>
                        ) : (

                          <h1> Save</h1>
                        )}


                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </dialog>
        </div>
        
      </main>
    </>
  );
}


