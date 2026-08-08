"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import { handleUploadImage } from "@/action/Test";
import {
  updatePhaseType,
  updatePrivatePhaseById,
  updatePublicPhaseById,
} from "@/service/project_detail.service";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isCompanyAdminRole, isProjectManagerRole } from "@/utils/roleUtils";
import { toast } from "react-toastify";

function EditPhase({ dataProject, members, companyMember, getCompany }) {
  const router = useRouter();
  const [data, setData] = useState(dataProject);
  const [status, setStatus] = useState(dataProject?.isPrivate === false);
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [previewSrc, setPreviewSrc] = useState(data?.image || "");
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [selectedMemberIds, setSelectedMemberIds] = useState([]);
  console.log("Datatafromparentt", data);
  useEffect(() => {
    setData(dataProject);
    setStatus(dataProject?.isPrivate === false);
  }, [dataProject]);

  useEffect(() => {
    const preSelectedMembers = (companyMember ?? []).filter((member) =>
      (members ?? []).some((m) => m.userId === member.userId),
    );
    setSelectedMembers(preSelectedMembers);
    setSelectedMemberIds(preSelectedMembers.map((member) => member.userId));
  }, [companyMember, members]);

  const handleChangeStatus = (e) => {
    setStatus(e.target.value === "public");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({
      ...data,
      [name]: value,
    });
  };

  const handleFileChange = async (e) => {
    const formData = new FormData();
    const file = e.target.files[0];
    displayPreview(file);
    formData.append("file", file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewSrc(reader.result);
      };
      reader.readAsDataURL(file);
    }
    try {
      const profileImage = await handleUploadImage(formData);
      if (!profileImage) {
        toast.error("Image upload failed. Please try a different file.");
        return;
      }
      setData({
        ...data,
        image: profileImage,
      });
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error("Image upload failed. Please try a different file.");
    }
  };

  const displayPreview = (file) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      setPreviewSrc(reader.result);
    };
  };

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    const lastCommaIndex = value.lastIndexOf(",");
    if (lastCommaIndex === -1) {
      setSearchTerm(value);
    } else {
      setSearchTerm(value.substring(lastCommaIndex + 1).trim());
    }
  };

  const handleMemberSelection = (member) => {
    setSelectedMembers((prevSelectedMembers) => {
      let newSelectedMembers;
      if (prevSelectedMembers.includes(member)) {
        newSelectedMembers = prevSelectedMembers.filter((m) => m !== member);
      } else {
        newSelectedMembers = [...prevSelectedMembers, member];
      }
      setSelectedMemberIds(newSelectedMembers.map((m) => m.userId));
      setSearchTerm("");
      return newSelectedMembers;
    });
  };

  const handleSelectAll = () => {
    const nonAdminMembers = companyMember.filter(
      (member) =>
        !isCompanyAdminRole(member.roleName) &&
        !isProjectManagerRole(member.roleName),
    );
    if (selectedMembers.length === nonAdminMembers.length) {
      setSelectedMembers([]);
      setSelectedMemberIds([]);
      setSearchTerm("");
    } else {
      setSelectedMembers(nonAdminMembers);
      setSelectedMemberIds(nonAdminMembers.map((member) => member.userId));
      setSearchTerm("");
    }
  };

  const filteredMembers = companyMember.filter(
    (member) =>
      member.firstName.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !isCompanyAdminRole(member.roleName) &&
      !isProjectManagerRole(member.roleName),
  );

  const selectedMembersNames = selectedMembers
    .map((member) => member.firstName)
    .join(", ");

  const getPreviewSrc = () => {
    if (previewSrc.startsWith("data:")) {
      return previewSrc;
    }
    return mediaUrl(previewSrc);
  };

  const handleSubmit = async () => {
    const phaseId = dataProject?.phaseId ?? data?.phaseId;
    if (!phaseId) {
      toast.error("Phase id is missing. Refresh the page and try again.");
      return;
    }

    const phaseName = (data?.phaseName ?? data?.name ?? "").trim();
    const description = (data?.description ?? "").trim();
    const image = data?.image ?? "";
    const projectId = data?.projectId ?? dataProject?.projectId;

    if (!phaseName || !description || !image) {
      toast.warning("Title, description, and image are required.");
      return;
    }

    const isPrivate = !status;
    setSaving(true);

    try {
      const typeRes = await updatePhaseType(phaseId, isPrivate);
      if (typeRes?.code && typeRes.code !== 200 && typeRes.code !== 201) {
        toast.error(
          typeRes?.message ?? typeRes?.detail ?? "Could not update phase type.",
        );
        return;
      }

      if (status) {
        const updateData = {
          name: phaseName,
          description,
          price: data?.price != null ? Number(data.price) : 0,
          image,
          projectId,
        };
        const res = await updatePublicPhaseById(phaseId, updateData);
        if (res?.code === 200) {
          toast.success("Phase updated successfully.");
          document.getElementById("edit_phase").checked = false;
          router.refresh();
        } else {
          toast.error(res?.message ?? res?.detail ?? "Could not update phase.");
        }
      } else {
        if (!selectedMemberIds?.length) {
          toast.warning("Select at least one member for a private phase.");
          return;
        }
        const updateData = {
          name: phaseName,
          description,
          price: data?.price != null ? Number(data.price) : 0,
          image,
          projectId,
          userId: selectedMemberIds,
        };
        const res = await updatePrivatePhaseById(phaseId, updateData);
        if (res?.code === 200) {
          toast.success("Phase updated successfully.");
          document.getElementById("edit_phase").checked = false;
          router.refresh();
        } else {
          toast.error(res?.message ?? res?.detail ?? "Could not update phase.");
        }
      }
    } catch (error) {
      console.error("Edit phase failed:", error);
      toast.error("Could not update phase. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* create phase button */}
      <label
        htmlFor="edit_phase"
        className="cursor-pointer flex justify-center items-center w-9 h-9 rounded-full hover:bg-gray-300 transition gap-2"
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
      </label>

      {/* pop up form create phase */}
      <input type="checkbox" id="edit_phase" className="modal-toggle" />
      <div className="modal">
        <div className="modal-box w-full max-w-[600px] p-0 no-scrollbar">
          <div className="py-[35px] px-[48px]">
            <div className="">
              <h1 className="text-primary text-sub_header_medium flex justify-start ">
                Edit Phase
              </h1>
              <div className="mt-[22px] flex">
                <Image
                  src={`${mediaUrl(getCompany?.companyProfile)}`}
                  className="rounded-full"
                  width={58}
                  height={58}
                  alt="ABA logo"
                />
                <div className="ml-[11px]">
                  <div className="text-paragraph16_medium flex justify-start">
                    {getCompany?.companyName}
                  </div>
                  <select
                    name=""
                    id=""
                    className="py-0 mt-2 rounded-md border-primary text-primary"
                    onChange={handleChangeStatus}
                  >
                    <option value="private">Private</option>
                    <option value="public">public</option>
                  </select>
                </div>
              </div>
            </div>
            <form className="mt-[13px] w-full">
              {/* Title */}
              <label
                htmlFor="title"
                className="flex justify-start text-paragrqph16_regular text-black"
              >
                Title
              </label>
              <input
                type="text"
                value={data?.phaseName}
                name="phaseName"
                onChange={handleChange}
                id="title"
                className="text-paragraph16_regular py-3 border w-full rounded-[8px] mb-[15px] mt-[5px] border-opacity-30 border-borderInput"
                placeholder="Title"
              />
              {/* Salary */}
              <label
                htmlFor="salary"
                className=" flex justify-start  w-full text-paragrqph16_regular text-black"
              >
                Salary
              </label>
              <input
                onChange={handleChange}
                type="text"
                value={data?.price}
                name="price"
                id="salary"
                className="text-paragraph16_regular py-3 border w-full rounded-[8px] mb-[15px] mt-[5px] border-opacity-30 border-borderInput"
                placeholder="500$-900$/month"
              />
              {/* Search member */}
              {status ? (
                " "
              ) : (
                <div className="relative">
                  <label htmlFor="member" className="flex justify-start w-full">
                    Member
                  </label>
                  <div className="relative mb-[15px]">
                    <input
                      type="text"
                      value={`${selectedMembersNames}${
                        selectedMembersNames ? ", " : ""
                      }${searchTerm}`}
                      onChange={handleSearchChange}
                      placeholder="Search members"
                      className="py-3 pl-12 text-paragraph16_regular focus:border-primary w-full rounded-[8px] border-primary border-opacity-30"
                      onFocus={() => setIsDropdownVisible(true)}
                    />
                    <div className="absolute top-[10px] left-2">
                      <Image
                        src="/assets/icons/Search.svg"
                        width={25}
                        height={25}
                        className="mx-2"
                        alt="search icon"
                      />
                    </div>
                    <div className="absolute top-[15px] right-2">
                      <Image
                        src="/assets/icons/Expand_down_light.svg"
                        className="mx-[10px] cursor-pointer"
                        width={15}
                        height={15}
                        alt="expand icon"
                        onClick={toggleDropdown}
                      />
                    </div>
                  </div>
                  {isDropdownVisible && (
                    <div className="w-full max-h-[200px] top-[78px] absolute z-40 bg-white border-2 border-primary border-opacity-30 rounded-[8px] mb-3 mt-[1px] p-[10px] overflow-y-auto">
                      <div
                        className="border rounded-md px-4 py-2 h-full overflow-y-auto border-gray-300 no-scrollbar"
                        id="1"
                      >
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            className="mr-3 rounded-[5px]"
                            checked={
                              selectedMembers.length ===
                              companyMember.filter(
                                (member) =>
                                  !isCompanyAdminRole(member.roleName),
                              ).length
                            }
                            onChange={handleSelectAll}
                          />
                          <Image
                            src="/assets/All member select (2).svg"
                            width={36}
                            height={36}
                            className="rounded-full"
                            alt="All members"
                          />
                          <p className="pl-4">All members</p>
                        </div>
                        {filteredMembers.map((member) => (
                          <div
                            className="flex items-center my-3"
                            key={member.userId}
                          >
                            <input
                              readOnly
                              checked={selectedMembers.includes(member)}
                              onChange={() => handleMemberSelection(member)}
                              type="checkbox"
                              className="mr-3 rounded-[5px]"
                            />
                            <Image
                              src={`${member?.avatar === null ? (member?.gender === "male" ? "/assets/images/default_profile_male.svg" : member?.gender === "female" ? "/assets/images/default_profile_female.svg" : "") : `${mediaUrl(member?.avatar)}`}`}
                              width={36}
                              height={36}
                              className="rounded-full w-[36px] h-[36px]"
                              alt={member.firstName}
                            />
                            <p className="pl-4">{member.firstName}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              {/* Input image */}
              <h1 className="flex justify-start text-black">Image</h1>
              <label
                htmlFor="file-upload"
                value={data?.image}
                className="w-full min-h-[150px] "
              ></label>
              <div
                className="w-full relative border border-primary border-opacity-30 rounded-[8px] min-h-[150px] mt-[5px] mb-[15px] overflow-hidden"
                id="dropzone"
              >
                <input
                  type="file"
                  className="absolute inset-0 w-full h-full opacity-0 z-30"
                  onChange={handleFileChange}
                />
                {previewSrc ? (
                  <img
                    src={getPreviewSrc()}
                    className="w-full h-full"
                    id="preview"
                    alt="Preview"
                  />
                ) : (
                  <div className="text-center py-10">
                    <svg
                      className="w-6 h-6 mx-auto text-current-50"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <h3 className="mt-2 text-sm font-medium text-gray-900">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer"
                      >
                        <span className="text-placeholder_color">
                          Drag and drop
                        </span>
                        <span className="text-indigo-600"> or browse</span>
                        <span className="text-placeholder_color">
                          {" "}
                          to upload
                        </span>
                        <input
                          id="file-upload"
                          name="file-upload"
                          type="file"
                          className="sr-only"
                          onChange={handleFileChange}
                        />
                      </label>
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      PNG, JPG, GIF up to 10MB
                    </p>
                  </div>
                )}
              </div>
              {/* Description */}
              <label
                htmlFor="description"
                className="flex justify-start text-black"
              >
                Description
              </label>
              <textarea
                onChange={handleChange}
                id="description"
                name="description"
                className="no-scrollbar w-full py-3 border-opacity-30 text-paragraph16_regular border-primary rounded-[8px] mt-[5px] resize-none"
                rows="5"
                value={data?.description}
                placeholder="Your Description"
              ></textarea>
              <div className="justify-end w-full flex mt-[24px]">
                <label
                  className="cursor-pointer px-[26px] py-[12px] border rounded-[10px] text-paragraph14_medium text-cancel_button border-primary border-opacity-30 bg-white mr-[10px]"
                  htmlFor="edit_phase"
                >
                  Cancel
                </label>
                <input
                  onClick={handleSubmit}
                  type="button"
                  value={saving ? "Saving..." : "Update"}
                  disabled={saving}
                  className="cursor-pointer px-[26px] text-paragraph14_medium py-[12px] rounded-[10px] text-white bg-primary disabled:opacity-60"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
export default EditPhase;
