"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import React, { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import { MdArrowDropDown } from "react-icons/md";
import WorkEperience from "@/components/WorkEperience";
import { z } from "zod";
import {
  getUserDetailService,
  updateProfileImageService,
} from "@/service/User.service";
import {
  deleteUserExperienceAction,
  getUserDetailsAction,
  updateUserDetailAction,
  updateUserProfileAction,
  updateuserExperienceAction,
} from "@/action/userAction";
import ResetPasswordComponent from "@/components/ResetPasswordComponent";
import Loading from "@/app/loading";
import { useRouter } from "next/navigation";

// import axios from 'axios';
function page() {
  const [uploadCoverImg, setUploadCoverImg] = useState(null);
  const [userDetail, setUserDetail] = useState();
  const [dob, setDob] = useState("");
  const [profileImage, setProfileImage] = useState();
  const [uploadProfileImage, setUploadProfileImage] = useState();
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    gender: "",
    bio: "",
    dob: "",
  });
  const router = useRouter();
  const schema = z.object({
    firstName: z.string()
      .min(1, { message: "First Name is required" })
      .refine((val) => val.trim().length > 0, { message: "" }),
    lastName: z.string()
      .min(1, { message: "Last Name is required" })
      .refine((val) => val.trim().length > 0, { message: "" }),
      dob: z.string().refine((val) => {
        const date = new Date(val);
        const today = new Date();
        today.setHours(0, 0, 0, 0); // set time to 00:00:00 to only compare dates
        return !isNaN(date.getTime()) && date < today;
      }, { message: "Date of Birth must be a valid date and cannot be today or in the future" }),
    
  });

  const handleGenderChange = (selectedGender) => {
    setFormData({
      ...formData,
      gender: selectedGender,
    });
  };
  // console.log("image ==== ",uploadProfileImage)

  const [experienceData, setExperienceData] = useState();
  useEffect(() => {
    // const mapExperience = userDetail?.payload?.experience?.map((item) => {
    //   const key = Object.keys(item)[0];
    //   return item[key];
    // });
    // setExperienceData(mapExperience);

    setExperienceData(userDetail?.payload?.experience);
  }, [userDetail]);
  console.log("user detail ", userDetail?.experience);

  useEffect(() => {
    const fetchData = async () => {
      // const data = await getUserDetailService();
      const data = await getUserDetailsAction();
      setUploadProfileImage(data?.payload?.avatar);
      setUserDetail(data);
      if (data?.payload?.dob) {
        setDob(new Date(data.payload.dob).toISOString().split("T")[0]);
      }
      setFormData({
        firstName: data.payload.firstName,
        lastName: data.payload.lastName,
        email: data.payload.email,
        gender: data.payload.gender,
        dob: data.payload.dob,
        bio: data.payload.bio,
      });
    };

    fetchData();
  }, []);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  // const handleUpdateProfile = async () => {
  //   // console.log("formData", formData);
  //   const res = await updateUserDetailAction(formData);
  //   console.log("ssssss", res);
  //   if (res?.status === "OK") {
  //     router.push(`/userprofile`);
  //   }
  // };
  const handleUpdateProfile = async () => {
    try {
      schema.parse(formData);

      const res = await updateUserDetailAction(formData);
      if (res?.status === "OK") {
        router.push(`/userprofile`);
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        const fieldErrors = err.flatten().fieldErrors;
        setErrors(fieldErrors);
      } else {
        console.error("An error occurred:", err);
      }
    }
  };
  // const handleUpdateUserExperince = () => {

  //   updateuserExperienceAction(experienceData);

  // }

  const [updateStatus, setUpdateStatus] = useState(false);
  const handleImageChange = async (e) => {
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append("file", file);

    console.log("form data ", file);

    try {
      const dataCover = await updateUserProfileAction(formData);

      setUploadCoverImg(dataCover);
      console.log("responsessss ", dataCover);
      if (file) {
        setProfileImage(URL.createObjectURL(file));
      }
      setUploadProfileImage(dataCover?.payload);
      setUpdateStatus(true);
    } catch (error) {
      console.error("Image upload failed: ", error);
    }
  };

  const gender = [
    {
      name: "male",
    },
    {
      name: "female",
    },
  ];

  const confirmDeleteHistoryData = {
    title: "Delete Work Experience",
    content: "You’re going to delete this work experience.",
  };

  const [valueGender, setvalueGender] = useState("Female");
  useEffect(() => {
    console.log(" gender ", valueGender);
  }, [valueGender]);

  const [openDropDown, setOpenDropDown] = useState(false);
  const closeDropDown = () => {
    setOpenDropDown(!openDropDown);
  };

  const [openGender, setGender] = useState(false);
  const closeGender = () => {
    setGender(!openGender);
  };

  console.log("form data ", formData);

  const [toggleState, setToggleState] = useState(1);
  const handleDobChange = (e) => {
    handleInputChange(e);
    setDob(e.target.value);
  };
  const handleDeleteUserExperience = async () => {
    await deleteUserExperienceAction();
  };

  const toggleTab = (index) => {
    setToggleState(index);
    console.log("user avatar", userDetail);
  };
  return (
    <main>
      <div className="bg-white border 2xl:w-[1320px] 2xl:mx-36 2xl:my-24 overflow-hidden  2xl:h-[940px]">
        <div>
          <div className="flex 2xl:mx-14 2xl:my-7">
            <Image
              src={"../assets/icons/edit_company.svg"}
              width={30}
              height={30}
            ></Image>
            <h1 className="2xl:text-sub_header_regular font-medium text-primary 2xl:my-2 2xl:mx-2">
              Setting
            </h1>
          </div>
          <div>
            <div className="flex 2xl:mx-20">
              <h1
                className={`text-paragrqph18_regular ${
                  toggleState === 1 ? "text-primary" : "text-gray_slate"
                }`}
                onClick={() => toggleTab(1)}
              >
                Profile
              </h1>
              <p
                className={`text-paragrqph18_regular  2xl:mx-10 ${
                  toggleState === 2 ? `text-primary` : `text-gray_slate`
                }`}
                onClick={() => toggleTab(2)}
              >
                Change Password
              </p>
            </div>
            <hr className="border my-3 border-primary border-opacity-35" />
            {toggleState === 1 && (
              <div className="flex 2xl:mx-[250px] 2xl:my-[50px]">
                <div className="">
                  <div>
                    <h1 className=" text-primary 2xl:mx-4 2xl:my-7 2xl:text-sub_header_regular font-medium  ">
                      My Profile
                    </h1>
                    <label
                      htmlFor="profile-image"
                      className="w-[140px] block rounded-full"
                    >
                      <img
                        className="relative 2xl:w-[140px] 2xl:h-[142px] rounded-full border-base-200 border-2"
                        src={
                          uploadProfileImage == null
                            ? userDetail?.payload?.gender === "male"
                              ? "/assets/images/default_profile_male.svg"
                              : userDetail?.payload?.gender === "female"
                                ? "/assets/images/default_profile_female.svg"
                                : "/assets/images/default_profile_male.svg"
                            : mediaUrl(uploadProfileImage)
                        }
                        alt="profile"
                      />

                      <input
                        id="profile-image"
                        type="file"
                        className=" w-[140px] hidden"
                        onChange={handleImageChange}
                      />
                    </label>
                  </div>
                  <div className="w-[23px] h-[23px]  bg-secondary 2xl:mx-[105px] 2xl:my-[-30px] rounded-full absolute ">
                    <img
                      className="lg:left-[5.6px] 2xl:top-[5.6px] relative"
                      src="./assets/images/Vector.svg"
                      alt="Venctor"
                    />
                  </div>
                  <div className="2xl:my-[80px]">
                    <div className="flex justify-between 2xl:right-[160px] relative">
                      <h1 className="text-sub_header_regular font-medium text-primary">
                        Work Experience
                      </h1>
                      <div>
                        <WorkEperience props={experienceData} />
                      </div>
                    </div>
                    <div className="carousel w-full bg-white border-black border border-opacity-5 2xl:w-[520px] 2xl:h-[200px] 2xl:right-[160px] 2xl:my-5 rounded-radius relative">
                      {experienceData?.length > 0 ? (
                        experienceData?.map((data, index) => (
                          <div
                            id="item1"
                            key={index}
                            className="carousel-item w-full"
                            data-carousel-item
                          >
                            <div className="2xl:mx-10 flex justify-between 2xl:my-5">
                              <div>
                                <h1 className="font-bold">
                                  {data.Academicyear}
                                </h1>
                                <p>
                                  <span className="font-medium 2xl:text-paragraph16_regular text-primary">
                                    {data.Position}
                                  </span>
                                  <span className="text-gray_slate">
                                    {" "}
                                    at the{" "}
                                  </span>
                                  <span className="text-primary">
                                    {data.Company}
                                  </span>
                                </p>
                                <p className="2xl:w-[370px] 2xl:my-3 ">
                                  {data.Description}
                                </p>
                              </div>

                              {/* <Menu2 confirmDeleteHistoryData={confirmDeleteHistoryData}/> */}
                              <div>
                                <div className="dropdown dropdown-bottom dropdown-left 2xl:my-[-20px] left-5 2xl:mx-10 relative">
                                  <div
                                    tabIndex={0}
                                    role="button"
                                    className="rounded-full w-10 h-10 flex items-center relative justify-center transition gap-2 m-1"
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
                                        fill-opacity="0.75"
                                      />
                                      <circle
                                        cx="2"
                                        cy="5.5"
                                        r="1.5"
                                        transform="rotate(180 2 5.5)"
                                        fill="#797474"
                                        fill-opacity="0.75"
                                      />
                                      <circle
                                        cx="2"
                                        cy="1.5"
                                        r="1.5"
                                        transform="rotate(180 2 1.5)"
                                        fill="#797474"
                                        fill-opacity="0.75"
                                      />
                                    </svg>
                                  </div>
                                  <ul
                                    tabIndex={0}
                                    className="dropdown-content  z-[1] menu  shadow relative bg-base-100 rounded-box w-36"
                                  >
                                    <li>
                                      {/* create phase button */}
                                      <label
                                        htmlFor="new_phase"
                                        className=" text-red-600  rounded-md w-32 h-8 flex items-center justify-center hover:bg-gray-300 transition gap-2"
                                      >
                                        <Image
                                          width={20}
                                          height={20}
                                          src="/assets/images/Delete.svg"
                                        />
                                        Remove
                                      </label>
                                    </li>
                                  </ul>
                                </div>
                                {/* pop up form create phase */}
                                <input
                                  type="checkbox"
                                  id="new_phase"
                                  className="modal-toggle"
                                />
                                <div className="modal">
                                  <div className="modal-box w-full max-w-[500px] p-0 no-scrollbar">
                                    <div className="py-10 ">
                                      <div className="flex justify-center mb-3">
                                        <Image
                                          className=" relative bottom-3"
                                          width={75}
                                          height={75}
                                          src="/assets/images/crisis (1) 1.svg"
                                        />
                                      </div>

                                      <h1
                                        className=" text-red-600 font-medium 2xl:text-paragrqph18_regular relative bottom-2
                                                                      flex justify-center"
                                      >
                                        Delete Work Experience
                                      </h1>
                                      <p className="flex justify-center">
                                        You’re going to delete this work
                                        experience.
                                      </p>
                                      <p className=" flex justify-center">
                                        Are you sure?
                                      </p>
                                    </div>
                                    <form
                                      action=""
                                      className="mt-[13px] w-full"
                                    >
                                      <div className="justify-center w-full flex relative bottom-8 ">
                                        <label
                                          className="cursor-pointer px-[26px] py-[12px] border rounded-[10px] text-paragraph14_medium text-cancel_button border-primary border-opacity-30 bg-white mr-[10px]"
                                          htmlFor="new_phase"
                                        >
                                          Cancel
                                        </label>
                                        <input
                                          type="submit"
                                          value="Delete"
                                          onClick={handleDeleteUserExperience}
                                          className="cursor-pointer px-[26px] text-paragraph14_medium py-[12px] rounded-[10px] text-white bg-red-600"
                                        />
                                      </div>
                                    </form>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="flex items-center justify-between ml-44 text-paragraph16_regular text-gray-400">
                          <h1>No data experience</h1>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div>
                  <h1 className="2xl:text-sub_header_regular font-medium text-primary ">
                    Personal Information
                  </h1>
                  <p className="text-gray_slate 2xl:my-2">
                    Update your information below
                  </p>
                  <div className="2xl:my-4">
                    <h1 className="2xl:my-2 font-medium">First Name</h1>
                    <input
                      type="First name"
                      value={formData.firstName}
                      name="firstName"
                      onChange={handleInputChange}
                      className=" text-paragraph16_regular pl-[28px] focus:outline-borderInput border border-primary border-opacity-30 focus:outline-[-1px] w-[370px] h-[54px] rounded-radius " 
                    />
                     {errors.firstName && (
                      <p className="text-red-500 text-paragraph14_regular">{errors.firstName}</p>
                    )}
                  </div>
                  <div className="2xl:my-4">
                    <h1 className="2xl:my-2 font-medium">Last Name</h1>
                    <input
                      type="last name"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className=" text-paragraph16_regular pl-[28px] focus:outline-borderInput border border-primary border-opacity-30 focus:outline-[-1px] w-[370px] h-[54px] rounded-radius"
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-paragraph14_regular">{errors.lastName}</p>
                    )}
                  </div>
                  {formData?.bio?.length > 0 ? (
                    <div className="2xl:my-4">
                      <h1 className="2xl:my-2 font-medium">bio</h1>
                      <input
                        type="bio"
                        value={formData.bio}
                        name="bio"
                        onChange={handleInputChange}
                        className=" text-paragraph16_regular pl-[28px] focus:outline-borderInput border border-primary border-opacity-30 focus:outline-[-1px] w-[370px] h-[54px] rounded-radius"
                      />
                     
                    </div>
                  ) : (
                    <div className="2xl:my-4">
                      <h1 className="2xl:my-2 font-medium">bio</h1>
                      <input
                        type="bio"
                        placeholder="No bio yet."
                        name="bio"
                        onChange={handleInputChange}
                        className=" text-paragraph16_regular pl-[28px] focus:outline-borderInput border border-primary border-opacity-30 focus:outline-[-1px] w-[370px] h-[54px] rounded-radius"
                      />
                    </div>
                  )}

                  <div className="2xl:my-4">
                    <h1 className="2xl:my-2 font-medium">Email</h1>
                    <input
                      disabled
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className=" text-paragraph16_regular pl-[28px] border border-primary border-opacity-30 focus:outline-[-1px] w-[370px] h-[54px] rounded-radius"
                    />
                  </div>
                  <div className="2xl:my-4">
                    <h1 className="2xl:my-2 font-medium">Gender</h1>
                    {/* <input
                      disabled
                      type="gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className=" 
                                             focus:outline-borderInput text-paragraph16_regular pl-[28px] border border-primary border-opacity-30 focus:outline-[-1px] w-[370px] h-[54px] rounded-radius bg-white"
                    /> */}
                    {/* <div className="2xl:mx-[330px] bottom-9 relative cursor-pointer ">
                      <MdArrowDropDown onClick={() => closeGender()} />
                      <div className="right-[-25px] top-9 absolute dropdown dropdown-end">
                        <ul
                          tabIndex={0}
                          className={`${
                            openGender == true ? "" : "hidden"
                          } z-[1] menu p-2 shadow bg-base-100 rounded-box w-52`}
                        >
                          {gender.map((item, key) => (
                            <li
                              key={key}
                              onClick={() => setvalueGender(item?.name)}
                            >
                              <a>{item?.name}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div> */}
                    <input
                      disabled
                      type="text"
                      name="gender"
                      value={formData.gender}
                      className="focus:outline-borderInput text-paragraph16_regular pl-[28px] border border-primary border-opacity-30 focus:outline-[-1px] w-[370px] h-[54px] rounded-radius bg-white"
                    />

                    <div className="2xl:mx-[330px] bottom-9 relative cursor-pointer">
                      <MdArrowDropDown onClick={() => closeGender()} />
                      <div className="right-[-25px] top-9 absolute dropdown dropdown-end">
                        <ul
                          tabIndex={0}
                          className={`${
                            openGender ? "" : "hidden"
                          } z-[1] menu p-2 shadow bg-base-100 rounded-box w-52`}
                        >
                          {gender.map((item, key) => (
                            <li
                              key={key}
                              onClick={() => handleGenderChange(item.name)}
                            >
                              <a>{item.name}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="2xl:my-[-20px]">
                    <h1 className="2xl:my-2 font-medium">Date</h1>
                    <input
                      type="date"
                      value={dob}
                      onChange={handleDobChange}
                      id="dob"
                      name="dob"
                      className="text-gray_slate text-paragraph16_regular pl-[28px] border border-primary border-opacity-30 w-[370px] h-[54px] rounded-radius"
                    /> {errors.dob && (<p className="text-red-500 text-paragraph14_regular">{errors.dob}</p>)}
                  </div>
                  <div className="flex 2xl:mx-[150px] gap-2 2xl:my-10 max-w-[600px]">
                    <label
                      htmlFor="edit_company"
                      className="bg-white cursor-pointer text-paragraph14_medium text-gray_slate font-bold py-3 px-4 border-2  rounded-radius"
                      type="button"
                    >
                      Cancel
                    </label>
                    <button
                      className="bg-primary text-white font-bold border-none text-paragraph14_medium px-4 py-3 rounded-radius cursor-pointer  hover:bg-blue-700 transition"
                      type="submit"
                      onClick={handleUpdateProfile}
                    >
                      save Change
                    </button>
                  </div>
                </div>
              </div>
            )}
            {toggleState == 2 && (
              <Suspense fallback={<Loading />}>
                <ResetPasswordComponent />
              </Suspense>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default page;
