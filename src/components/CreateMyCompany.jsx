"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { handleUploadImage } from "@/action/Test";
import { useForm } from "react-hook-form";
import { createCompanyAction } from "@/action/myCompanyAction";

function CreateCompany() {
  const [coverImage, setCoverImage] = useState(null);
  const [profileImage, setProfileImage] = useState("/assets/images/member.svg"); // Initial profile image;
  const [uploadCoverImg, setUploadCoverImg] = useState();
  const [uploadProfileImage, setUploadProfileImage] = useState();
  const [create, setCreate] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // State to control dialog visibility

  const handleImageChange = async (e) => {
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append("file", file);
    const dataCover = await handleUploadImage(formData); //take it to get image

    if (file) {
      setCoverImage(URL.createObjectURL(file));
    }
    setUploadCoverImg(dataCover);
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

  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    console.log("data from create", data);
    const createCompany = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: data.address,
      description: data.description,
      profileImage: uploadProfileImage,
      coverImage: uploadCoverImg,
    };

    try {
      setCreate(true);
      console.log("Create Company: ", createCompany);
      const response = await createCompanyAction(createCompany);
      if (response) {
        // Reset form fields after successful submission
        setProfileImage("/assets/images/member.svg"); // Reset profile image
        setCoverImage(null); // Reset cover image
        setIsOpen(false); // Close the dialog
        router.push("/company");
        setCreate(false);
      } else {
        console.error("Error creating company");
      }
    } catch (error) {
      console.error("Error creating company:", error);
      alert("Error creating company: " + error.message);
    }
  };
  const validateNoLeadingTrailingSpaces = (value) => {
    if (value.trim() === "") {
      return "Field cannot contain only spaces";
    }
    return true;
  };

  return (
    <>
      <button
        className="bg-primary hover:bg-blue-600 transition py-2 px-5 rounded-lg 2xl:py-3 2xl:px-9 2xl:rounded-radius text-paragraph14_medium font-medium text-white"
        htmlFor="my_modal_1"
        onClick={() => setIsOpen(true)}
      >
        Create
      </button>
      {isOpen && (
        <dialog
          id="my_modal_1"
          className="modal bg-black bg-opacity-25 w-full"
          open
        >
          <div className="modal-box max-w-[600px] h-fit relative no-scrollbar w-[700px] left-[4%] top-[25px]">
            <div className=" h-[830px] shadow-none rounded-radius">
              <h1 className="flex justify-center pt-[16px] text-sub_header_regular font-bold text-primary pb-3">
                Create Your Company
              </h1>

              <div className="modal-action">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="pb-[15px]">
                    <div className="flex items-center justify-center w-[579px] h-[208px] pt-1 pl-7">
                      <label
                        htmlFor="cover-image"
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className="flex flex-col items-center justify-center w-[520px] h-[208px] border-1 border-gray-300 border rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
                      >
                        {coverImage ? (
                          <Image
                            width={100}
                            height={80}
                            src={coverImage}
                            alt="cover"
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
                          name="coverImage"
                          type="file"
                          className="hidden"
                          onChange={handleImageChange}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="absolute cursor-pointer left-[80px] top-[250px]">
                    <label
                      htmlFor="profile-image"
                      className="max-w-[91px] max-h-[91px] rounded-full"
                    >
                      <div className="relative w-[91px] h-[91px] rounded-full cursor-pointer overflow-hidden border-2 border-white">
                        <Image
                          width={91}
                          height={91}
                          src={profileImage}
                          alt="profile"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <input
                        id="profile-image"
                        name="profileImage"
                        type="file"
                        className="hidden w-[50px] h-[50px]"
                        onChange={handleProfileImageChange}
                      />
                    </label>
                  </div>

                  <div className="w-[20px] h-[19px] bg-secondary left-[145px] top-[320px] rounded-full absolute">
                    <img
                      className="left-1 top-1 relative"
                      src="/assets/images/Vector.svg"
                      alt="Vector"
                    />
                  </div>

                  <div className="pt-12 pl-10">
                    <div className="pb-[16px]">
                      <input
                        type="text"
                        id="companyName"
                        name="name"
                        {...register("name", {
                          required: "Name is required",
                          validate: validateNoLeadingTrailingSpaces,
                        })}
                        placeholder="Name"
                        className="text-paragraph16_regular pl-[28px] border-primary border-opacity-30 w-[520px] h-[54px] text-black rounded-radius"
                      />
                      {errors.name && (
                        <p className="text-red-600">{errors.name.message}</p>
                      )}
                    </div>
                    <div className="pb-[16px]">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Invalid email address",
                          },
                          validate: validateNoLeadingTrailingSpaces,
                        })}
                        placeholder="Email"
                        className="text-paragraph16_regular text-black pl-[28px] border border-primary border-opacity-30 w-[520px] h-[54px] rounded-radius"
                      />
                      {errors.email && (
                        <p className="text-red-600">{errors.email.message}</p>
                      )}
                    </div>
                    <div className="pb-[16px]">
                      <input
                        type="text"
                        id="address"
                        name="address"
                        {...register("address", {
                          required: "Address is required",
                          validate: validateNoLeadingTrailingSpaces,
                        })}
                        placeholder="Address"
                        className="text-paragraph16_regular text-black pl-[28px] border-primary border-opacity-30 focus:outline-[-1px] w-[520px] h-[54px] rounded-radius"
                      />
                      {errors.address && (
                        <p className="text-red-600">{errors.address.message}</p>
                      )}
                    </div>
                    <div className="pb-[16px]">
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        {...register("phone", {
                          required: "Phone is required",
                          pattern: {
                            value: /^\d{8,11}$/,
                            message:
                              "Phone number must be more than 9 digits and less than 11 digits",
                          },
                          validate: validateNoLeadingTrailingSpaces,
                        })}
                        placeholder="Phone"
                        className="text-paragraph16_regular text-black pl-[28px] border border-primary border-opacity-30 focus:outline-[-1px] w-[520px] h-[54px] rounded-radius"
                      />
                      {errors.phone && (
                        <p className="text-red-600">{errors.phone.message}</p>
                      )}
                    </div>
                    <div className="pb-[16px]">
                      <textarea
                        id="description"
                        name="description"
                        {...register("description", {
                          validate: validateNoLeadingTrailingSpaces,
                        })}
                        rows="4"
                        className="resize-none pl-[28px] block h-[150px] p-2.5 w-[520px] text-paragraph16_regular text-black pb-5 rounded-lg border border-primary border-opacity-30 focus:outline-[1px]"
                        placeholder="Descrip about your company."
                      ></textarea>
                      {errors.description && (
                        <p className="text-red-600">
                          {errors.description.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pr-5 pt-1 bottom-7">
                    <div className="modal-action self-end m-0">
                      <button
                        className="py-3 px-6 bg-white hover:bg-white border rounded-radius text-paragraph14_medium border-primary border-opacity-30 text-gray_slate"
                        type="button"
                        onClick={() => setIsOpen(false)} // Close the dialog when "Cancel" button is clicked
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
                            Create
                          </div>
                        ) : (
                          <div>Create</div>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}

export default CreateCompany;
