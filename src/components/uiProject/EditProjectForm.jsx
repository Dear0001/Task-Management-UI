import React, { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import { updateProjectByIdAction } from "@/action/myProjectAction";
import { isCompanyAdminRole } from "@/utils/roleUtils";
import { mediaUrl } from "@/utils/mediaUrl";

const EditProjectDialog = ({ projectId, members, companyId }) => {
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const dropdownRef = useRef(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter members based on search input (Matching CreateProject filtering)
  useEffect(() => {
    const filtered = (members ?? []).filter(
      (member) =>
        member?.userId != null &&
        !isCompanyAdminRole(member.roleName) &&
        (member.firstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          member.lastName?.toLowerCase().includes(searchQuery.toLowerCase())),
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
    if (searchQuery.trim() || filteredMembers.length > 0) {
      setDropdownOpen(true);
    }
  };

  const handleCloseModal = () => {
    reset();
    setSelectedMemberId(null);
    setSearchQuery("");
    setDropdownOpen(false);
    document.getElementById(`editProject${projectId}`)?.close();
  };

  const validateNoLeadingTrailingSpaces = (value) => {
    if (value && value.trim() === "") {
      return "Field cannot contain only spaces";
    }
    return true;
  };

  const onSubmit = async (data) => {
    const projectData = {
      projectName: data.projectName,
      description: data.description?.trim() || "No description",
      companyId: Number(companyId),
      projectMangerId: selectedMemberId ? Number(selectedMemberId) : null,
    };

    try {
      setLoading(true);
      await updateProjectByIdAction(projectData);
      handleCloseModal();
    } catch (error) {
      console.error("Failed to update project:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <dialog id={`editProject${projectId}`} className="modal">
      <div className="modal-box h-fit w-[92vw] max-w-[700px] max-h-[85vh] overflow-y-auto relative bg-white rounded-radius shadow-xl p-6">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="bg-white shadow-none rounded-radius">
            <h1 className="text-primary font-bold text-sub_header_regular mt-2 mx-2">
              Edit Your Project
            </h1>

            <div className="mt-5 space-y-6 mx-2">
              {/* Project Title Field */}
              <div>
                <label
                  htmlFor="projectName"
                  className="block text-paragraph16_medium pb-2 text-label_color"
                >
                  Title
                </label>
                <input
                  type="text"
                  id="projectName"
                  placeholder="Enter project title"
                  className="text-paragraph16_regular px-4 border border-primary border-opacity-30 w-full h-[54px] rounded-radius focus:outline-none focus:ring-1 focus:ring-primary"
                  {...register("projectName", {
                    required: "Title is required",
                    validate: validateNoLeadingTrailingSpaces,
                  })}
                />
                {errors.projectName && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.projectName.message}
                  </p>
                )}
              </div>

              {/* Project Manager Search & Dropdown (Identical Design to CreateProject) */}
              <div className="relative" ref={dropdownRef}>
                <label className="block text-paragraph16_medium pb-2 text-label_color">
                  Project manager
                </label>

                {/* Search Input Container */}
                <div className="relative flex items-center">
                  <img
                    className="absolute left-4 w-5 h-5 pointer-events-none"
                    src="/assets/images/Search.svg"
                    alt="Search Icon"
                  />
                  <input
                    type="text"
                    placeholder="Search project manager"
                    className="pl-12 pr-4 border border-primary border-opacity-30 w-full h-[54px] rounded-radius text-paragraph16_regular focus:outline-none focus:ring-1 focus:ring-primary"
                    onChange={handleSearchChange}
                    onFocus={handleSearchInputFocus}
                    value={searchQuery}
                  />
                </div>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute left-0 right-0 top-full mt-1 z-50 bg-white border border-gray-200 shadow-lg rounded-radius max-h-[200px] overflow-y-auto p-2">
                    {filteredMembers?.length > 0 ? (
                      filteredMembers.map((member) => (
                        <div
                          key={member?.userId}
                          onClick={() =>
                            handleCheckboxChange(
                              member.userId,
                              `${member.firstName} ${member.lastName}`,
                            )
                          }
                          className="flex items-center gap-3 p-2 my-1 border border-secondary rounded-radius hover:bg-gray-50 cursor-pointer transition"
                        >
                          <input
                            type="checkbox"
                            className="h-5 w-5 cursor-pointer rounded border-gray-400 text-primary focus:ring-primary"
                            checked={selectedMemberId === member.userId}
                            onChange={() => {}} // Handled by outer div click
                          />

                          <div className="avatar flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full overflow-hidden relative border">
                              <Image
                                width={32}
                                height={32}
                                className="object-cover"
                                src={
                                  member?.avatar
                                    ? mediaUrl(member.avatar)
                                    : member?.gender === "female"
                                      ? "/assets/images/default_profile_female.svg"
                                      : "/assets/images/default_profile_male.svg"
                                }
                                alt={`${member.firstName} ${member.lastName}`}
                              />
                            </div>
                            <span className="text-paragraph14_medium text-gray-800">
                              {`${member.firstName} ${member.lastName}`}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-gray-500 text-paragraph14_medium">
                        No member found
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Description Field */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-paragraph16_medium pb-2 text-label_color"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  rows="4"
                  className="px-4 py-3 block h-[140px] w-full resize-none text-paragraph16_regular rounded-lg border border-primary border-opacity-30 focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Write description about project"
                  {...register("description", {
                    validate: validateNoLeadingTrailingSpaces,
                  })}
                ></textarea>
                {errors.description && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-4">
                <button
                  onClick={handleCloseModal}
                  type="button"
                  className="py-3 rounded-radius px-6 bg-white border cursor-pointer border-primary border-opacity-30 hover:bg-gray-50 text-paragraph14_medium text-gray-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="py-3 rounded-radius px-6 bg-primary border-none cursor-pointer text-white hover:bg-blue-600 text-paragraph14_medium flex items-center justify-center min-w-[90px]"
                  disabled={loading}
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5 text-white"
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
                      <span>Saving...</span>
                    </div>
                  ) : (
                    <span>Save Changes</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </dialog>
  );
};

export default EditProjectDialog;
