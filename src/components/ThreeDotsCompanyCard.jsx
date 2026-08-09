"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import React, { useEffect, useState } from "react";
import {
  deleteCompanyAction,
  updateCompanyCardAction,
} from "@/action/myCompanyAction";
import { getCompanyById } from "@/service/CompanyService";
import { handleUploadImage } from "@/action/Test";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const ThreeDotsCompanyCard = ({ companyId }) => {
  const [coverImage, setCoverImage] = useState(null);
  const [profileImage, setProfileImage] = useState("/assets/images/member.svg"); // Initial profile image;
  const [uploadCoverImage, setUploadCoverImage] = useState("");
  const [uploadProfileImage, setUploadProfileImage] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleDropdownToggle = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.target.classList.add("dragging");
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.target.classList.remove("dragging");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.target.classList.remove("dragging");
    const files = e.dataTransfer.files;
    if (files.length) {
      handleImageChange({ target: { files } });
    }
  };

  const [openRemove, setOpenRemove] = useState(true);
  const [Updatedata, setUpdatedata] = useState("");
  const [formData, setFormData] = useState(null);

  const router = useRouter();
  useEffect(() => {
    setCoverImage(`${mediaUrl(Updatedata?.coverImage)}`);
  }, [Updatedata]);

  useEffect(() => {
    setProfileImage(`${mediaUrl(Updatedata?.companyProfile)}`);
  }, [Updatedata]);

  const [create, setCreate] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSetOpenRemove = () => {
    document.getElementById(`company-id${companyId}`).showModal();
    setIsDropdownOpen(false);
    setOpenRemove(!openRemove);
  };
  const handleEditCompany = async () => {
    const data = await getCompanyById(companyId);
    setUpdatedata(data?.payload);
    document.getElementById(`edit_company${companyId}`).checked = true;
    setIsDropdownOpen(false);
  };

  const handleImageChange = async (e) => {
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append("file", file);
    const dataCover = await handleUploadImage(formData);
    if (file) {
      setCoverImage(URL.createObjectURL(file));
    }
    setUploadCoverImage(dataCover);
  };

  const handleProfileImageChange = async (e) => {
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append("file", file);
    const profileImage = await handleUploadImage(formData);
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
    setUploadProfileImage(profileImage);
  };

  const validateNoLeadingTrailingSpaces = (value) => {
    if (value.trim() === "") {
      return "Field cannot contain only spaces";
    }
    return true;
  };
  useEffect(() => {
    const fetchData = async () => {
      const data = await getCompanyById(companyId);
      setUpdatedata(data?.payload);
      setFormData({
        name: data?.payload?.name || "",
        email: data?.payload?.email || "",
        phone: data?.payload?.phone || "",
        address: data?.payload?.address || "",
        description: data?.payload?.description || "",
      });
    };

    fetchData();
  }, [companyId]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: formData });
  const onSubmit = async (data) => {
    const company = {
      name: data.name || Updatedata.name,
      email: data.email || Updatedata.email,
      phone: data.phone,
      address: data.address,
      description: data?.description || Updatedata?.description,
      profileImage: uploadProfileImage || Updatedata?.companyProfile,
      coverImage: uploadCoverImage || Updatedata.coverImage,
    };

    try {
      setCreate(true);
      const res = await updateCompanyCardAction(companyId, company);
      if (res?.status === "OK") {
        toast.success("The company was updated successfully!.");
      } else if (error) {
        toast.error("The company wasn't updated successfully!.");
      }
      setProfileImage("/assets/images/member.svg"); // Reset profile image
      setCoverImage(null); // Reset cover image
      setUploadProfileImage(null);
      setIsOpen(false); // Close the dialog
      setCreate(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeteleCompany = async () => {
    const res = await deleteCompanyAction(companyId);

    if (res?.status === "OK") {
      toast.success("The comapny was deleted successfully!.");
    } else if (error) {
      toast.error("The company was't deleted successfully!.");
    }
  };

  return (
    <div>
      <div
        tabIndex={0}
        role="button"
        className="rounded-full w-8 h-8 flex items-center justify-center mt-2 hover:bg-gray-100 transition"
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
            className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52"
          >
            <li>
              <button
                onClick={() => handleEditCompany(setIsOpen(true))}
                htmlFor="edit_company"
              >
                <div className="text-paragraph14_regular text-primary flex items-center justify-center transition gap-2">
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
                  Edit Company
                </div>
              </button>
            </li>
            <li>
              <button onClick={handleSetOpenRemove}>
                <div className="text-paragraph14_regular text-red-600 rounded-md flex items-center justify-cente transition gap-2">
                  <svg
                    width="26"
                    height="25"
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
                </div>
              </button>
            </li>
          </ul>
        )}
      </div>
      {isOpen && (
        <div>
          <input
            type="checkbox"
            id={`edit_company${companyId}`}
            className="modal-toggle"
          />

          <div className="modal" role="dialog">
            <div className="modal-box w-[92vw] max-w-[600px] max-h-[85vh] p-0 bg-white shadow-around rounded-radius overflow-y-auto">
              <div className="w-full py-[45px] px-6 sm:px-[48px]">
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  //  onSubmit={onSubmit}
                >
                  <h1 className="text-sub_header_regular font-bold text-primary">
                    Edit Your Company
                  </h1>
                  <div className="pb-[30px] w-full">
                    <div className="flex justify-center h-[208px] mt-[22px] w-full ">
                      <label
                        htmlFor="cover-image"
                        className="flex flex-col items-center justify-center w-full h-[208px] border-1 border-gray-300 border rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
                      >
                        <div
                          className="relative w-full h-full bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center"
                          onDragOver={handleDragOver}
                          onDragLeave={handleDragLeave}
                          onDrop={handleDrop}
                        >
                          {coverImage ? (
                            <Image
                              src={coverImage}
                              alt="Cover"
                              layout="fill"
                              objectFit="cover"
                              className="rounded-lg"
                            />
                          ) : (
                            <React.Fragment>
                              <svg
                                className="w-6 h-6 mr-1 text-current-50"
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
                              <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                                Drag your files here or click in this area
                              </p>
                            </React.Fragment>
                          )}
                          <input
                            id="cover-image"
                            type="file"
                            {...register("coverImage")}
                            name="coverImage"
                            className="hidden"
                            onChange={handleImageChange}
                          />
                        </div>
                      </label>
                    </div>
                  </div>
                  <div className="relative h-0 max-w-[91px]">
                    <label
                      htmlFor="profile-image"
                      className="relative left-[42px] top-[-90px] p-0 cursor-pointer "
                    >
                      <Image
                        width={91}
                        height={91}
                        className="left-[82px] top-0  w-[81px] h-[82px] rounded-full bg-white border-white border-2"
                        src={profileImage}
                        alt="profile"
                      />
                      <input
                        id="profile-image"
                        type="file"
                        name="profileImage"
                        {...register("profileImage")}
                        className="hidden w-fit"
                        onChange={handleProfileImageChange}
                      />
                      <div className="w-[20px] h-[19px] flex justify-center items-center bg-secondary left-14 top-16 rounded-full absolute ">
                        <img
                          className=""
                          src="/assets/images/Vector.svg"
                          alt="Venctor"
                        />
                      </div>
                    </label>
                  </div>

                  <div className="m-w-[600px]">
                    <div className="pb-[16px] ">
                      <input
                        type="text"
                        name="companyName"
                        id="companyName"
                        defaultValue={Updatedata?.companyName}
                        placeholder="Name"
                        {...register("name", {
                          required: "Name is required.",
                          validate: validateNoLeadingTrailingSpaces,
                        })}
                        className="w-full text-paragraph16_regula border-gray-200 h-[54px] rounded-radius"
                      />
                    </div>
                    <div className="pb-[16px]">
                      <input
                        type="text"
                        name="email"
                        id="email"
                        defaultValue={Updatedata?.email}
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Invalid email address",
                          },
                          validate: validateNoLeadingTrailingSpaces,
                        })}
                        placeholder="Email"
                        className="text-paragraph16_regular border-gray-200 w-full h-[54px] rounded-radius"
                      />
                    </div>
                    <div className="pb-[16px]">
                      <input
                        type="text"
                        name="address"
                        id="address"
                        defaultValue={Updatedata?.address}
                        {...register("address", {
                          required: "Address is required.",
                          validate: validateNoLeadingTrailingSpaces,
                        })}
                        placeholder="Address"
                        className="text-paragraph16_regular border-gray-200 w-full h-[54px] rounded-radius"
                      />
                    </div>
                    <div className="pb-[16px]">
                      <input
                        type="text"
                        name="phone"
                        id="phone"
                        defaultValue={Updatedata?.phone}
                        {...register("phone", {
                          required: "Phone is required.",
                          validate: validateNoLeadingTrailingSpaces,
                        })}
                        placeholder="Phone"
                        className="text-paragraph16_regular border-gray-200 w-full h-[54px] rounded-radius"
                      />
                    </div>
                    <div className="pb-[16px]">
                      <textarea
                        id="description"
                        name="description"
                        type="text"
                        defaultValue={Updatedata?.description}
                        {...register("description", {
                          required: "Description is required.",
                          validate: validateNoLeadingTrailingSpaces,
                        })}
                        rows="4"
                        className="resize-none text-paragraph16_regular pl-[18px] block h-[150px] p-2.5 w-full pb-5  rounded-lg border-gray-200 focus:border-blue-500  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                        placeholder="Detail of the bug..."
                      ></textarea>
                    </div>
                  </div>
                  <div className="flex items-center relative left-5 top-2 justify-end gap-2 pr-5 pt-1 bottom-7">
                    <div className="modal-action self-end m-0">
                      <button
                        className="py-3 px-6 bg-white hover:bg-white border rounded-radius text-paragraph14_medium border-primary border-opacity-30 text-gray_slate"
                        type="button"
                        onClick={() => setIsOpen(false)}
                      >
                        Cancel
                      </button>
                    </div>
                    <div>
                      <button
                        className="bg-primary hover:bg-blue-500 text-white font-bold border-1 text-paragraph14_medium hover:cursor-pointer px-6 py-3 bottom-9 rounded-radius"
                        type="submit"
                        disabled={create}
                      >
                        {create ? (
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
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      <div>
        <dialog id={`company-id${companyId}`} className="modal">
          <div className="modal-box bg-white w-[92vw] max-w-[440px] p-4 shadow-around rounded-2xl border">
            <div className="flex flex-col items-center pb-10">
              <img className="mt-2" src="/assets/crisis (1) 1.svg" />
              <h5 className="mt-6 mb-1 text-xl font-medium text-rose-600 text-red-600 dark:text-white">
                Delete List Card Company?
              </h5>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                You’re going to delete this list card Company.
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
                  <button className=" py-3 px-6 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray_slate">
                    Cancel
                  </button>
                  <button
                    // onClick={() => deleteCompanyAction(companyId)}
                    onClick={handleDeteleCompany}
                    className=" py-3 px-6 rounded-lg text-paragraph14_medium font-medium text-white bg-red-600"
                  >
                    Delete
                  </button>
                </form>
              </div>
            </div>
          </div>
        </dialog>
      </div>
    </div>
  );
};

export default ThreeDotsCompanyCard;
