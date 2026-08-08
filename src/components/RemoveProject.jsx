"use client";
import {
  daleteProjectAction,
  updateProjectByIdAction,
} from "@/action/myProjectAction";
import {
  deleteProjectService,
  getProjectCardByIdService,
} from "@/service/project.service";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { isCompanyAdminRole, isProjectManagerRole } from "@/utils/roleUtils";

function RemoveProject({ paramsCompany, members, projectId }) {
  const safeMembers = Array.isArray(members) ? members : [];
  const projectManager = safeMembers.find((member) =>
    isProjectManagerRole(member?.roleName),
  );
  const [isChecked, setIsChecked] = useState(false);
  const [selectedMemberId, setSelectedMemberId] = useState(
    `${projectManager?.userId}`,
  );
  const [searchQuery, setSearchQuery] = useState(
    `${projectManager?.firstName} ${projectManager?.lastName}`,
  );
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [updateProject, setUpdateProject] = useState("");
  const [openRemove, setOpenRemove] = useState(true);
  const [create, setCreate] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [searchMember, setSearchMember] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [Loading, setLoading] = useState(false);

  const handleDropdownToggle = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  useEffect(() => {
    const projectManager = safeMembers.find((member) =>
      isProjectManagerRole(member?.roleName),
    );
    setSearchMember(`${projectManager?.firstName} ${projectManager?.lastName}`);
  }, [safeMembers]);

  useEffect(() => {
    const filtered = safeMembers.filter((member) => {
      const firstName = member?.firstName ? member.firstName.toLowerCase() : "";
      const lastName = member?.lastName ? member.lastName.toLowerCase() : "";
      return (
        (firstName.includes(searchQuery.toLowerCase()) ||
          lastName.includes(searchQuery.toLowerCase())) &&
        !isCompanyAdminRole(member?.roleName)
      );
    });
    setFilteredMembers(filtered);
  }, [searchQuery, safeMembers]);

  const handleCheckboxChange = (memberId, memberName) => {
    setIsChecked(!isChecked);
    setSearchMember(memberName);
    if (selectedMemberId === memberId) {
      setSelectedMemberId(null);
      setSearchQuery("");
    } else {
      setSelectedMemberId(memberId);
      setSearchQuery(memberName);
    }
    setDropdownOpen(false);
  };

  useEffect(() => {
    console.log(`Checkbox is ${isChecked ? "checked" : "unchecked"}`);
  }, [isChecked]);

  const handleSearchChange = (event) => {
    if (isChecked) {
      setSearchQuery("");
    } else {
      const { value } = event.target;
      setSearchQuery(value);
      setDropdownOpen(!!value.trim());
    }
  };

  const handleSearchInputFocus = () => {
    setDropdownOpen(true);
  };

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    const projectData = {
      projectName: data?.projectName,
      description: data?.description,
      companyId: paramsCompany?.companyId,
      projectMangerId: selectedMemberId,
    };
    try {
      const res = await updateProjectByIdAction(projectId, projectData);
      console.log("res:", res);
      if (res?.status === "OK") {
        toast.success("The project was updated successfully!.", {
          position: "top-center",
        });
      }
      setCreate(false);
      setDropdownOpen(false);
      setIsOpen(false);
      setLoading(false);
    } catch (error) {
      toast.error("The project was't updated successfully!.", {
        position: "top-center",
      });
      console.log(error);
    } finally {
      setCreate(false);
    }
  };

  const validateNoLeadingTrailingSpaces = (value) => {
    if (value.trim() === "") {
      return "Field cannot contain only spaces";
    }
    return true;
  };

  const handleEditCardProject = async () => {
    const data = await getProjectCardByIdService(projectId);
    setUpdateProject(data?.payload);
    setValue("projectName", data?.payload?.projectName);
    setValue("description", data?.payload?.description);
    const projectManager = safeMembers.find(
      (member) => member?.userId === data?.payload?.projectManagerId,
    );
    if (projectManager) {
      setSearchQuery(`${projectManager.firstName} ${projectManager.lastName}`);
    } else {
      setSearchQuery("");
    }
    document.getElementById(`editProject${projectId}`).showModal();
    setIsDropdownOpen(false);
  };

  const handleRemoveProject = () => {
    document.getElementById(`cardAlert${projectId}`).showModal();
    setOpenRemove(!openRemove);
    setIsDropdownOpen(false);
  };

  const removeProject = async () => {
    try {
      const res = await daleteProjectAction(projectId);
      console.log(res, "res");
      if (res?.code === 200) {
        toast.success("The project was deleted successfully!.", {
          position: "top-center",
        });
      }
    } catch (error) {
      toast.error("The project wasn't deleted successfully!.", {
        position: "top-center",
      });
    }
  };
  return (
    <>
      <div
        tabIndex={0}
        role="button"
        className=" rounded-full absolute w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition gap-2 m-1 -z-10"
        onClick={handleDropdownToggle}
      >
        <svg
          width="4"
          height="11"
          viewBox="0 0 4 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="2"
            cy="9.5"
            r="1.5"
            transform="rotate(180 2 9.5)"
            fill="#797474"
            fillOpacity="0.75"
          />
          <circle
            cx="2"
            cy="5.5"
            r="1.5"
            transform="rotate(180 2 5.5)"
            fill="#797474"
            fillOpacity="0.75"
          />
          <circle
            cx="2"
            cy="1.5"
            r="1.5"
            transform="rotate(180 2 1.5)"
            fill="#797474"
            fillOpacity="0.75"
          />
        </svg>
      </div>
      <div>
        {isDropdownOpen && (
          <ul
            tabIndex={0}
            className="dropdown-content z-50 menu p-2 shadow bg-base-100 rounded-box w-44 absolute"
          >
            <li>
              <div>
                <button
                  className="text-paragraph14_regular text-blue-600 rounded-md flex items-center justify-cente transition gap-2"
                  onClick={() => handleEditCardProject(setIsOpen(true))}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12.4999 5.00007L14.9999 7.50007M10.8333 16.6667H17.4999M4.16659 13.3334L3.33325 16.6667L6.66659 15.8334L16.3216 6.17841C16.634 5.86586 16.8096 5.44201 16.8096 5.00007C16.8096 4.55813 16.634 4.13429 16.3216 3.82174L16.1783 3.67841C15.8657 3.36596 15.4419 3.19043 14.9999 3.19043C14.558 3.19043 14.1341 3.36596 13.8216 3.67841L4.16659 13.3334Z"
                      stroke="#3D7EDF"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Edit Project
                </button>
              </div>
            </li>
            <li>
              <div>
                <button
                  className="text-paragraph14_regular text-red-600 rounded-md flex items-center justify-cente transition gap-2"
                  onClick={handleRemoveProject}
                >
                  <svg
                    width="23"
                    height="22"
                    viewBox="0 0 21 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.28906 12.5L9.28906 10"
                      stroke="#ff0000"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12.6289 12.5L12.6289 10"
                      stroke="#ff0000"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M3.44141 5.83331H18.474V5.83331C18.0043 5.83331 17.7694 5.83331 17.5742 5.87258C16.7842 6.03147 16.1667 6.64895 16.0078 7.43895C15.9686 7.63418 15.9686 7.86903 15.9686 8.33874V12.6666C15.9686 14.5523 15.9686 15.4951 15.3828 16.0809C14.797 16.6666 13.8542 16.6666 11.9686 16.6666H9.94683C8.06122 16.6666 7.11841 16.6666 6.53262 16.0809C5.94684 15.4951 5.94684 14.5523 5.94684 12.6666V8.33874C5.94684 7.86903 5.94684 7.63418 5.90757 7.43895C5.74868 6.64895 5.1312 6.03147 4.3412 5.87258C4.14597 5.83331 3.91112 5.83331 3.44141 5.83331V5.83331Z"
                      stroke="#ff0000"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9.34525 2.80883C9.44041 2.72023 9.65011 2.64194 9.94181 2.5861C10.2335 2.53027 10.5909 2.5 10.9586 2.5C11.3263 2.5 11.6837 2.53027 11.9754 2.5861C12.2671 2.64194 12.4768 2.72023 12.572 2.80883"
                      stroke="#ff0000"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  Remove
                </button>
              </div>
            </li>
          </ul>
        )}
      </div>
      {isOpen && (
        <dialog id={`editProject${projectId}`} className="modal">
          <form onClick={handleSubmit(onSubmit)}>
            <div className="modal-box bg-white w-[92vw] max-w-[600px] max-h-[85vh] overflow-y-auto shadow-around rounded-radius">
              <h1 className="text-primary font-bold text-sub_header_regular mt-4 sm:mt-10 pl-4 sm:pl-[49px]">
                Edit Your Project
              </h1>
              <div className="mt-8 px-4 sm:pl-[49px] sm:pr-4">
                <div className="mb-7">
                  <h1 className="font-bold pb-3 text-label_color">
                    Title <span className="text-red-500">*</span>
                  </h1>
                  <input
                    type="text"
                    id="projectName"
                    name="projectName"
                    defaultValue={projectName}
                    {...register("projectName", {
                      required: "Project Name is required",
                      validate: validateNoLeadingTrailingSpaces,
                    })}
                    className="text-paragraph16_regular text-label_color pl-[28px] border border-blue-200 w-full h-[54px] rounded-radius"
                  />
                  {errors.projectName && (
                    <p className="text-red-600 text-sm">
                      {errors.projectName.message}
                    </p>
                  )}
                </div>
                <div className="relative ">
                  <div className="text-paragraph16_regular pb-5 font-bold text-label_color">
                    Project manager
                  </div>
                  <input
                    type="text"
                    placeholder="Search project manager"
                    className="pl-[49px] border border-primary text-label_color border-opacity-30 w-full h-[54px] rounded-radius text-paragraph16_regular"
                    onChange={handleSearchChange}
                    onFocus={handleSearchInputFocus}
                    value={searchMember}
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
                      <ul className=" top-[-20px] absolute">
                        <li
                          className="relative flex left-0 flex-col py-3 px-4 shadow menu dropdown-content z-[1] bg-base-100 rounded-box w-full max-h-[150px] overflow-y-auto"
                          style={{
                            display: "block",
                          }}
                        >
                          {filteredMembers?.length > 0 ? (
                            filteredMembers?.map((member) => (
                              <div
                                key={member?.userId}
                                className="border mx-2 rounded-radius border-secondary my-1 hover:bg-white"
                              >
                                {console.log(" member ", member?.userId)}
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
                                            `${member.firstName} ${member.lastName}`,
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
                                      <img
                                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg"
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
                <div className="bottom-[60px] relative">
                  <h1 className="font-bold pb-3 text-label_color">
                    Description
                  </h1>
                  <textarea
                    id="description"
                    name="description"
                    defaultValue={description}
                    {...register("description", {
                      validate: validateNoLeadingTrailingSpaces,
                    })}
                    rows="4"
                    className=" text-justify px-2 resize-none block h-[150px] p-2 w-full text-paragraph16_regular pb-5 text-label_color rounded-lg border border-blue-200 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 focus:outline-[1px] pt-4 pl-8"
                    placeholder="Description"
                  >
                    {errors.description && (
                      <p className="text-red-600 text-sm">
                        {errors.description.message}
                      </p>
                    )}
                  </textarea>
                </div>

                <>
                  <div
                    className="gap-3 mr-12 flex justify-end relative bottom-8"
                    action=""
                    method="dialog"
                  >
                    <button
                      className="  py-3 px-6 cursor-pointer rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray-800"
                      onClick={() => setIsOpen(false)}
                    >
                      Cancel
                    </button>
                    <button
                      className=" py-3 px-6 rounded-lg cursor-pointer text-paragraph14_medium font-medium text-white bg-blue-500"
                      type="submit"
                      disabled={create}
                    >
                      {Loading ? (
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
                          Save Change
                        </div>
                      ) : (
                        <div>Save Change</div>
                      )}
                    </button>
                  </div>
                </>
              </div>
            </div>
          </form>
        </dialog>
      )}
      {/* Remove */}
      <dialog id={`cardAlert${projectId}`} className="modal">
        <div className="modal-box bg-white w-[92vw] max-w-[440px] p-4 shadow-around rounded-2xl border">
          <div className="flex flex-col items-center pb-10">
            <img className="mt-2" src="/assets/crisis (1) 1.svg" />
            <h5 className="mt-6 mb-1 text-xl font-medium text-rose-600 text-red-600 dark:text-white">
              Delete project?
            </h5>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              You’re going to delete this project.
            </span>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Are you sure?
            </p>

            <div>
              <form
                className="flex mt-6 md:mt-6 gap-7"
                action=""
                method="dialog"
              >
                <button className=" py-3 px-6 rounded-lg text-paragraph14_medium cursor-pointer font-medium border border-blue-300 bg-white text-gray-800">
                  Cancel
                </button>
                <button
                  // onClick={() => daleteProjectAction(projectId)}
                  onClick={removeProject}
                  className=" py-3 px-6 rounded-lg text-paragraph14_medium cursor-pointer font-medium text-white bg-red-600"
                >
                  Delete
                </button>
              </form>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
export default RemoveProject;
