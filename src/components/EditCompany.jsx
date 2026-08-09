"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import { handleUploadImage } from "@/action/Test";
import { updateCompanyCardAction } from "@/action/myCompanyAction";
import { getCompanyById } from "@/service/CompanyService";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function EditCompany({ companyId }) {
  const [coverImage, setCoverImage] = useState(null);
  const [profileImage, setProfileImage] = useState("/assets/images/member.svg"); // Initial profile image
  const [uploadCoverImage, setUploadCoverImage] = useState("");
  const [uploadProfileImage, setUploadProfileImage] = useState("");
  const [Updatedata, setUpdatedata] = useState(null);
  const [formData, setFormData] = useState({});
  const [create, setCreate] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const handleProfileImageChange = async (e) => {
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append("file", file);
    try {
      const profileImage = await handleUploadImage(formData);
      console.log("profile image company:", profileImage);
      if (file) {
        setProfileImage(URL.createObjectURL(file));
      }
      setUploadProfileImage(profileImage);
    } catch (err) {
      setError("Error uploading profile image");
    }
  };

  const handleImageChange = async (e) => {
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append("file", file);
    try {
      const dataCover = await handleUploadImage(formData);
      console.log("cover image company :", dataCover);
      if (file) {
        setCoverImage(URL.createObjectURL(file));
      }
      setUploadCoverImage(dataCover);
    } catch (err) {
      setError("Error uploading cover image");
    }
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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getCompanyById(companyId);
        setUpdatedata(data?.payload);
        setFormData({
          name: data?.payload?.name || "",
          email: data?.payload?.email || "",
          phone: data?.payload?.phone || "",
          address: data?.payload?.address || "",
          description: data?.payload?.description || "",
        });
      } catch (error) {
        console.error("Error fetching company data:", error);
        setError("Error fetching company data");
      }
    };

    fetchData();
  }, [companyId]);

  useEffect(() => {
    if (Updatedata) {
      setCoverImage(`${mediaUrl(Updatedata?.coverImage)}`);
    }
  }, [Updatedata]);

  useEffect(() => {
    if (Updatedata) {
      setProfileImage(`${mediaUrl(Updatedata?.companyProfile)}`);
    }
  }, [Updatedata]);

  const handleEditCompany = async () => {
    try {
      const data = await getCompanyById(companyId);
      setUpdatedata(data?.payload);
      document.getElementById(`edit_company${companyId}`).checked = true;
      console.log("data", data);
    } catch (error) {
      console.error("Error editing company:", error);
    }
  };

  const { register, handleSubmit } = useForm({ defaultValues: formData });

  const onSubmit = async (data) => {
    const company = {
      name: data?.name || Updatedata?.name,
      email: data?.email || Updatedata?.email,
      phone: data?.phone || Updatedata?.phone,
      address: data?.address || Updatedata?.address,
      description: data?.description || Updatedata?.description,
      profileImage: uploadProfileImage || Updatedata?.companyProfile,
      coverImage: uploadCoverImage || Updatedata?.coverImage,
    };
    console.log("company", company);
    try {
      const response = await updateCompanyCardAction(companyId, company);
      console.log("object", response);
      if (response?.code === 200) {
        toast.success("The company was updated successfully!.", {
          position: "top-center",
        });
        setIsOpen(false); // Close the dialog
        router.push(`/company/company-detail/${companyId}`);
      } else {
        toast.error("The comapny wasn't updated successfully!.", {
          position: "top-center",
        });
        console.error("Error creating company");
      }
    } catch (error) {
      console.error("Error creating company:", error);
      // alert('Error creating company: ' + error.message);
    } finally {
      setCreate(false);
    }
  };

  return (
    <div>
      <div>
        <label
          className="flex cursor-pointer border p-[8px] rounded-lg  transition  hover:bg-blue-gray-100 bg-white 2xl:w-12 lg:w-8 text-primary"
          htmlFor={`edit_company${companyId}`}
          onClick={() => handleEditCompany(setIsOpen(true))}
        >
          <Image
            src={"../../assets/icons/edit_company.svg"}
            width={30}
            height={30}
          />
        </label>
        {isOpen && (
          <div>
            <input
              type="checkbox"
              id={`edit_company${companyId}`}
              className="modal-toggle"
            />
            <div className="modal" role="dialog">
              <div className="modal-box w-[92vw] max-w-[600px] max-h-[85vh] p-0 bg-white shadow-around rounded-radius overflow-y-auto no-scrollbar">
                <div className="w-full">
                  <div className="sticky top-0 z-20 bg-white pt-[35px] px-6 sm:px-[48px] pb-4 border-b border-slate-200">
                    <h1 className="text-sub_header_regular font-bold text-primary">
                      Edit Your Company
                    </h1>
                  </div>
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="px-6 sm:px-[48px] pt-6"
                  >
                    <div className="pb-[30px] w-full">
                      <div className="flex justify-center h-[208px] mt-[22px] w-full">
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
                              <img
                                src={coverImage}
                                alt="Cover"
                                className="w-full h-full object-cover rounded-lg"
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
                              className="hidden"
                              {...register("coverImage")}
                              onChange={handleImageChange}
                            />
                          </div>
                        </label>
                      </div>
                    </div>
                    <div className="relative h-0 max-w-[91px]">
                      <label
                        htmlFor="profile-image"
                        className="relative left-[52px] top-[-100px] p-0 cursor-pointer"
                      >
                        <img
                          className="left-[82px] top-0 w-[91px] h-[92px] rounded-full bg-white border-white border-2"
                          src={profileImage}
                          alt="profile"
                          name="profileImage"
                          {...register("profileImage")}
                        />
                        <input
                          id="profile-image"
                          type="file"
                          className="hidden w-fit"
                          onChange={handleProfileImageChange}
                        />
                        <div className="w-[20px] h-[19px] flex justify-center items-center bg-secondary left-16 top-16 rounded-full absolute">
                          <img
                            src="../../assets/images/Vector.svg"
                            alt="Vector"
                          />
                        </div>
                      </label>
                    </div>
                    <div className="m-w-[600px]">
                      <div className="pb-[16px]">
                        <input
                          type="text"
                          name="companyName"
                          id="companyName"
                          defaultValue={Updatedata?.companyName}
                          placeholder="Name"
                          {...register("name", {
                            required: "Name is required",
                          })}
                          className="w-full text-paragraph16_regula border-gray-200 h-[54px] rounded-radius"
                        />
                      </div>
                      <div className="pb-[16px]">
                        <input
                          type="email"
                          name="email"
                          id="email"
                          defaultValue={Updatedata?.email}
                          {...register("email", {
                            required: "Email is required",
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: "Invalid email address",
                            },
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
                            required: "Phone is required",
                            pattern: {
                              value: /^\d{8,11}$/,
                              message:
                                "Phone number must be more than 9 digits and less than 11 digits",
                            },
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
                            required: "Description is required",
                          })}
                          rows="4"
                          className="resize-none text-paragraph16_regular pl-[10px] block h-[150px] p-2.5 w-full pb-5 rounded-lg border-gray-200 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                          placeholder="description"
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
                          Save Change
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
