"use client";
import {
  daleteProjectAction,
  updateProjectByIdAction,
} from "@/action/myProjectAction";
import { getProjectCardByIdService } from "@/service/project.service";
import { mediaUrl } from "@/utils/mediaUrl";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { isCompanyAdminRole, isProjectManagerRole } from "@/utils/roleUtils";

function RemoveProject({ paramsCompany, members, projectId }) {
  const safeMembers = Array.isArray(members) ? members : [];

  const [isChecked, setIsChecked] = useState(false);
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [openRemove, setOpenRemove] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const getMemberAvatar = (member) =>
    member?.avatar
      ? mediaUrl(member.avatar)
      : member?.gender === "female"
        ? "/assets/images/default_profile_female.svg"
        : "/assets/images/default_profile_male.svg";

  const selectedMember = safeMembers.find(
    (member) => Number(member?.userId) === Number(selectedMemberId),
  );

  const handleDropdownToggle = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const getMemberFullName = (member) =>
    `${member?.firstName ?? ""} ${member?.lastName ?? ""}`.trim().toLowerCase();

  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = safeMembers.filter((member) => {
      const firstName = member?.firstName ? member.firstName.toLowerCase() : "";
      const lastName = member?.lastName ? member.lastName.toLowerCase() : "";
      const fullName = getMemberFullName(member);
      return (
        (!query ||
          firstName.includes(query) ||
          lastName.includes(query) ||
          fullName.includes(query)) &&
        !isCompanyAdminRole(member?.roleName)
      );
    });
    setFilteredMembers(filtered);
  }, [searchQuery, safeMembers]);

  const handleSelectMember = (member) => {
    setSelectedMemberId(member.userId);
    setSearchQuery(`${member.firstName} ${member.lastName}`);
    setDropdownOpen(false);
  };

  const handleSearchChange = (event) => {
    const { value } = event.target;
    setSearchQuery(value);
    setDropdownOpen(!!value.trim() || Boolean(selectedMemberId));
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
      if (res?.status === "OK") {
        toast.success("The project was updated successfully!", {
          position: "top-center",
        });
      }
      setDropdownOpen(false);
      setIsOpen(false);
    } catch (error) {
      toast.error("The project wasn't updated successfully!", {
        position: "top-center",
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const validateNoLeadingTrailingSpaces = (value) => {
    if (value && value.trim() === "") {
      return "Field cannot contain only spaces";
    }
    return true;
  };

  const handleEditCardProject = async () => {
    try {
      const data = await getProjectCardByIdService(projectId);
      setValue("projectName", data?.payload?.projectName);
      setValue("description", data?.payload?.description);

      const projectManagerId =
        data?.payload?.projectManagerId ?? data?.payload?.projectMangerId;

      const projectManager = safeMembers.find(
        (member) => Number(member?.userId) === Number(projectManagerId),
      );
      if (projectManager) {
        setSearchQuery(
          `${projectManager.firstName} ${projectManager.lastName}`,
        );
        setSelectedMemberId(projectManager.userId);
      } else {
        setSearchQuery("");
        setSelectedMemberId(null);
      }
      setProjectName(data?.payload?.projectName || "");
      setDescription(data?.payload?.description || "");
      setIsDropdownOpen(false);
      setIsOpen(true);
      setTimeout(() => {
        document.getElementById(`editProject${projectId}`)?.showModal();
      }, 0);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemoveProject = () => {
    document.getElementById(`cardAlert${projectId}`).showModal();
    setOpenRemove(!openRemove);
    setIsDropdownOpen(false);
  };

  const removeProject = async () => {
    try {
      const res = await daleteProjectAction(projectId);
      if (res?.code === 200) {
        toast.success("The project was deleted successfully!", {
          position: "top-center",
        });
      }
    } catch (error) {
      toast.error("The project wasn't deleted successfully!", {
        position: "top-center",
      });
    }
  };

  return (
    <>
      {/* Options Menu Button */}
      <button
        type="button"
        className="rounded-full absolute w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition m-1 z-10"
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
      </button>

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <ul className="dropdown-content z-50 menu p-2 shadow bg-base-100 rounded-box w-44 absolute right-0 mt-8">
          <li>
            <button
              className="text-paragraph14_regular text-blue-600 rounded-md flex items-center gap-2 w-full text-left"
              onClick={handleEditCardProject}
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
          </li>
          <li>
            <button
              className="text-paragraph14_regular text-red-600 rounded-md flex items-center gap-2 w-full text-left"
              onClick={handleRemoveProject}
            >
              <svg
                width="20"
                height="20"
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
          </li>
        </ul>
      )}

      {/* Edit Modal */}
      {isOpen && (
        <dialog id={`editProject${projectId}`} className="modal">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="modal-box bg-white w-[92vw] max-w-[600px] max-h-[85vh] overflow-y-auto p-6 sm:p-8 rounded-2xl shadow-xl">
              <h1 className="text-xl font-bold text-gray-800 mb-6">
                Edit Your Project
              </h1>

              {/* Title Field */}
              <div className="mb-5">
                <label
                  htmlFor="projectName"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="projectName"
                  {...register("projectName", {
                    required: "Project Name is required",
                    validate: validateNoLeadingTrailingSpaces,
                  })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-700"
                  placeholder="Enter project name"
                />
                {errors.projectName && (
                  <p className="text-red-600 text-xs mt-1">
                    {errors.projectName.message}
                  </p>
                )}
              </div>

              {/* Project Manager Search & Selection */}
              <div className="mb-5 relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Project Manager
                </label>

                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </span>
                  <input
                    type="text"
                    placeholder="Search project manager"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-700"
                    onChange={handleSearchChange}
                    onFocus={() => setDropdownOpen(true)}
                    value={searchQuery}
                  />
                </div>

                {selectedMember && (
                  <div className="mt-3 rounded-2xl border border-blue-100 bg-blue-50 p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-blue-200 bg-white">
                      <img
                        src={getMemberAvatar(selectedMember)}
                        alt={`${selectedMember.firstName} ${selectedMember.lastName}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-blue-900 truncate">
                        {`${selectedMember.firstName} ${selectedMember.lastName}`}
                      </p>
                      <p className="text-xs text-blue-700 truncate">
                        {selectedMember?.roleName || "Project manager"}
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-blue-700">
                      Current manager
                    </span>
                  </div>
                )}

                {/* Dropdown List */}
                {dropdownOpen && (
                  <ul className="absolute z-20 left-0 right-0 mt-1 max-h-48 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-lg">
                    {filteredMembers.length > 0 ? (
                      filteredMembers.map((member) => {
                        const isSelected = selectedMemberId === member.userId;
                        return (
                          <li
                            key={member.userId}
                            onClick={() => handleSelectMember(member)}
                            className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-blue-50 transition-colors ${
                              isSelected ? "bg-blue-50" : ""
                            }`}
                          >
                            <input
                              type="checkbox"
                              readOnly
                              checked={isSelected}
                              className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                            />
                            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-gray-100 border border-gray-200">
                              <img
                                src={getMemberAvatar(member)}
                                alt={`${member.firstName} ${member.lastName}`}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm text-gray-700 font-medium">
                                {`${member.firstName} ${member.lastName}`}
                              </div>
                              <div className="text-xs text-gray-500">
                                {member?.roleName || "Team member"}
                              </div>
                            </div>
                            {isSelected && (
                              <span className="text-xs font-semibold text-blue-600">
                                Selected
                              </span>
                            )}
                          </li>
                        );
                      })
                    ) : (
                      <li className="p-4 text-center text-sm text-gray-500">
                        No members found
                      </li>
                    )}
                  </ul>
                )}
              </div>

              {/* Description Field */}
              <div className="mb-6">
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  {...register("description", {
                    validate: validateNoLeadingTrailingSpaces,
                  })}
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-700 resize-none"
                  placeholder="Enter project description"
                />
                {errors.description && (
                  <p className="text-red-600 text-xs mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  className="py-2.5 px-5 rounded-lg text-sm font-medium border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="py-2.5 px-5 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition flex items-center gap-2 disabled:opacity-50"
                >
                  {loading && (
                    <svg
                      className="animate-spin h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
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
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  )}
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        </dialog>
      )}

      {/* Remove Modal */}
      <dialog id={`cardAlert${projectId}`} className="modal">
        <div className="modal-box bg-white w-[92vw] max-w-[440px] p-6 shadow-xl rounded-2xl border">
          <div className="flex flex-col items-center text-center">
            <img
              className="w-12 h-12 mb-4"
              src="/assets/crisis (1) 1.svg"
              alt="Warning"
            />
            <h5 className="text-xl font-bold text-red-600 mb-2">
              Delete project?
            </h5>
            <p className="text-sm text-gray-500">
              You’re going to delete this project.
            </p>
            <p className="text-sm text-gray-500 font-medium mt-1">
              Are you sure?
            </p>

            <form
              className="flex gap-4 mt-6 w-full justify-center"
              method="dialog"
            >
              <button
                type="button"
                className="w-1/2 py-2.5 rounded-lg text-sm font-medium border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={removeProject}
                className="w-1/2 py-2.5 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition"
              >
                Delete
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}

export default RemoveProject;
