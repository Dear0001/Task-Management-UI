import { mediaUrl } from "@/utils/mediaUrl";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Image from "next/image";
import { handleUploadImage } from "@/action/Test";
import createPhaseAction, { createPrivatePhaseAction } from "@/action/phaseAction";
import { isCompanyAdminRole, isProjectManagerRole } from "@/utils/roleUtils";
import { toast } from "react-toastify";

// Zod schema definition
const phaseSchema = z.object({
  name: z.string().min(1, "Title is required").refine(value => !value.startsWith(' '), {
    message: "Title cannot start with a space"
  }),
  description: z.string().min(1, "Description is required").refine(value => !value.startsWith(' '), {
    message: "Description cannot start with a space"
  }),
  price: z.string().min(1, "Salary is required").refine(value => !value.startsWith(' '), {
    message: "Salary cannot start with a space"
  }),
  image: z.any().refine(file => file, "Image is required"),
});

const CreateNewPhase = ({ id, companyMember, getCompany }) => {
  const router = useRouter();
  const [coverImage, setCoverImage] = useState(null);
  const [status, setStatus] = useState(false);
  const [previewSrc, setPreviewSrc] = useState("");
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [uploadCoverImg, setUploadCoverImg] = useState(null);
  const [filteredMembers, setFilteredMembers] = useState();
  const [selectedMemberIds, setSelectedMemberIds] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const modalCheckboxRef = useRef(null);
  const projectId = id;
  const { register, handleSubmit, control, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(phaseSchema),
  });

  useEffect(() => {
    const filtered = companyMember?.filter(
      (member) =>
        (member.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          member.lastName.toLowerCase().includes(searchQuery.toLowerCase())) &&
        !isCompanyAdminRole(member.roleName) &&
        !isProjectManagerRole(member.roleName)
    );
    setFilteredMembers(filtered);
  }, [searchQuery, companyMember]);

  const handleCheckboxChange = (userId) => {
    setSelectedMemberIds((prevSelected) =>
      prevSelected.includes(userId)
        ? prevSelected.filter((id) => id !== userId)
        : [...prevSelected, userId]
    );
  };

  const handleSearchChange = (event) => {
    const { value } = event.target;
    setSearchQuery(value);
    setIsDropdownVisible(!!value.trim());
  };

  const handleChangeStatus = (e) => {
    setStatus(e.target.value === "public");
  };

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const handleImageChange = async (e) => {
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append("file", file);

    try {
      const dataCover = await handleUploadImage(formData);
      if (!dataCover) {
        toast.error("Image upload failed. Please try a different file.");
        return;
      }
      setUploadCoverImg(dataCover);
      setValue("image", file); // Update image value in the form

      if (file) {
        setCoverImage(URL.createObjectURL(file));
        setPreviewSrc(URL.createObjectURL(file));
      }
    } catch (error) {
      console.error("Image upload failed: ", error);
      toast.error("Image upload failed. Please try a different file.");
    }
  };

  const onSubmit = async (data) => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    const phaseInfo = {
      name: data.name.trim(), // Trim leading spaces before storing
      description: data.description.trim(), // Trim leading spaces before storing
      price: data.price.trim(), // Trim leading spaces before storing
      image: uploadCoverImg,
      projectId: projectId,
    };

    if (status) {
      try {
        await createPhaseAction(phaseInfo);
        if (modalCheckboxRef.current) {
          modalCheckboxRef.current.checked = false;
        }
        router.refresh();
      } catch (error) {
        console.error("Error creating phase: ", error);
        toast.error("Could not create phase. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      const privatePhaseInfo = {
        ...phaseInfo,
        userIds: selectedMemberIds,
      };

      try {
        const res = await createPrivatePhaseAction(privatePhaseInfo);
        if (modalCheckboxRef.current && res.code === 201) {
          modalCheckboxRef.current.checked = false;
        }
        router.refresh();
      } catch (error) {
        console.error("Error creating private phase: ", error);
        toast.error("Could not create phase. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div>
      <label
        htmlFor="new_phase"
        className="cursor-pointer h-[36px] w-[36px] bg-primary rounded-[10px] flex justify-center items-center"
      >
        <Image src="/assets/icons/plus.svg" width={18} height={18} alt="plus" />
      </label>

      <input
        type="checkbox"
        id="new_phase"
        className="modal-toggle"
        ref={modalCheckboxRef}
      />
      <div className="modal">
        <div className="modal-box w-full max-w-[600px] p-0 no-scrollbar">
          <form onSubmit={handleSubmit(onSubmit)} className="py-[35px] px-[48px]">
            <div>
              <h1 className="text-primary text-sub_header_medium">
                Create new phase
              </h1>
              <div className="mt-[22px] flex items-center">
                <Image
                  src={`${mediaUrl(getCompany?.companyProfile)}`}
                  className="rounded-full"
                  width={58}
                  height={58}
                  alt="ABA logo"
                />
                <div className="ml-[11px]">
                  <div className="text-paragraph16_medium">{getCompany?.companyName}</div>
                  <select
                    name="status"
                    className="py-0 mt-2 rounded-md border-primary text-primary"
                    onChange={handleChangeStatus}
                  >
                    <option value="private">Private</option>
                    <option value="public">Public</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-[13px]">
              <label htmlFor="name" className="w-full text-paragraph16_regular text-black">
                Title
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="text-paragraph16_regular py-3 border w-full rounded-[8px] mb-[15px] mt-[5px] border-opacity-30 border-borderInput"
                placeholder="Title"
                {...register("name")}
                onChange={(e) => {
                  const value = e.target.value.trimStart(); // Trim leading spaces on change
                  setValue("name", value);
                }}
              />
              {errors.name && <p className="text-red-500 text-paragraph14_regular">{errors.name.message}</p>}

              <label htmlFor="price" className="w-full text-paragraph16_regular text-black">
                Salary
              </label>
              <input
                type="text"
                id="price"
                name="price"
                className="text-paragraph16_regular py-3 border w-full rounded-[8px] mb-[15px] mt-[5px] border-opacity-30 border-borderInput"
                placeholder="0$"
                {...register("price")}
                onChange={(e) => {
                  const value = e.target.value.trimStart(); // Trim leading spaces on change
                  setValue("price", value);
                }}
              />
              {errors.price && <p className="text-red-500 text-paragraph14_regular">{errors.price.message}</p>}

              {!status && (
                <div className="relative mb-[15px]">
                  <label htmlFor="projectId">Members</label>
                  <input
                    type="text"
                    id="projectId"
                    name="projectId"
                    placeholder="Search members"
                    className="py-3 pl-12 text-paragraph16_regular focus:border-primary w-full rounded-[8px] border-primary border-opacity-30"
                    onChange={handleSearchChange}
                  />
                  <div className="absolute top-[35px] left-2">
                    <Image
                      src="/assets/icons/Search.svg"
                      width={25}
                      height={25}
                      className="mx-2"
                      alt="search icon"
                    />
                  </div>
                  <div className="absolute top-[35px] right-2">
                    <Image
                      src="/assets/icons/Expand_down_light.svg"
                      className="mx-[10px] cursor-pointer"
                      width={15}
                      height={15}
                      alt="expand icon"
                      onClick={toggleDropdown}
                    />
                  </div>
                  {isDropdownVisible && (
                    <div className="w-full max-h-[150px] top-[78px] absolute z-40 bg-white border-2 border-primary border-opacity-30 rounded-[8px] mb-3 mt-[1px] p-[10px] overflow-auto">
                      {filteredMembers?.map((member) => (
                        <div key={member.userId} className="flex items-center mb-[5px]">
                          <input
                            type="checkbox"
                            name="members"
                            id={member.userId}
                            checked={selectedMemberIds.includes(member.userId)}
                            onChange={() => handleCheckboxChange(member.userId)}
                          />
                          <Image
                            src={
                              member?.avatar === null
                                ? member?.gender === "male"
                                  ? "/assets/images/default_profile_male.svg"
                                  : member?.gender === "female"
                                  ? "/assets/images/default_profile_female.svg"
                                  : ""
                                : `${mediaUrl(member?.avatar)}`
                            }
                            width={36}
                            height={36}
                            className="rounded-full w-[36px] h-[36px]"
                            alt="member"
                          />
                          <p className="pl-4">
                            {member.firstName} {member.lastName}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <label htmlFor="file-upload" className="w-full min-h-[150px] text-black">
                Image
              </label>
              <div
                className="w-full relative border border-primary border-opacity-30 rounded-[8px] min-h-[150px] mt-[5px] mb-[15px] overflow-hidden"
                id="dropzone"
              >
                <input
                  type="file"
                  id="file-upload"
                  name="image"
                  className="absolute inset-0 w-full h-full opacity-0 z-30"
                  onChange={handleImageChange}
                />
                {previewSrc ? (
                  <img
                    src={previewSrc}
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
                      <label htmlFor="file-upload" className="relative cursor-pointer">
                        <span className="text-placeholder_color">Drag and drop</span>
                        <span className="text-indigo-600"> or browse</span>
                        <span className="text-placeholder_color"> to upload</span>
                      </label>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        onChange={handleImageChange}
                      />
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  </div>
                )}
              </div>
              {errors.image && <p className="text-red-500 text-paragraph14_regular">{errors.image.message}</p>}

              <label htmlFor="description" className="text-black">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                className="no-scrollbar w-full py-3 border-opacity-30 text-paragraph16_regular border-primary rounded-[8px] mt-[5px] resize-none"
                rows="5"
                placeholder="Your Description"
                {...register("description")}
                onChange={(e) => {
                  const value = e.target.value.trimStart(); // Trim leading spaces on change
                  setValue("description", value);
                }}
              ></textarea>
              {errors.description && <p className="text-red-500 text-paragraph14_regular">{errors.description.message}</p>}

              <div className="justify-end w-full flex mt-[24px]">
                <label
                  className="cursor-pointer px-[26px] py-[12px] border rounded-[10px] text-paragraph14_medium text-cancel_button border-primary border-opacity-30 bg-white mr-[10px]"
                  htmlFor="new_phase"
                >
                  Cancel
                </label>
                <input
                  type="submit"
                  value={isSubmitting ? "Creating..." : "Create"}
                  disabled={isSubmitting}
                  className="cursor-pointer px-[26px] text-paragraph14_medium py-[12px] rounded-[10px] text-white bg-primary disabled:opacity-60"
                />
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateNewPhase;
