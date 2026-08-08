"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import { handleUploadImage } from "@/action/Test";
import { createTaskAction } from "@/action/taskServerAction";
import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";
import { toast } from "react-toastify";
import { z } from "zod";
import { isCompanyAdminRole, isProjectManagerRole } from "@/utils/roleUtils";

const taskSchema = z.object({
  taskName: z.string().nonempty("Task Name is required"),
  title: z.string().nonempty("Title is required"),
  dueDate: z.string().nonempty("Due Date is required"),
  attachment: z.array(z.any()).optional(),
  phaseId: z.union([z.string(), z.number()]),
  userIds: z.array(z.number()).min(1, "Please select at least one member"),
  taskDescription: z.string().trim().min(1, "Description is required"),
});

function CreateTask({ id, companyMember }) {
  const [fileNames, setFileNames] = useState([]);
  const [memberId, setMemberId] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [fileData, setFileData] = useState([]);
  const [errors, setErrors] = useState({});
  const dropdownRef = useRef(null);

  const members = (companyMember ?? []).filter(
    (member) =>
      !isCompanyAdminRole(member.roleName) &&
      !isProjectManagerRole(member.roleName),
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleFileChange = async (event) => {
    const files = Array.from(event.target.files);
    const fileNames = files.map((file) => file.name);
    setFileNames((prevFileNames) => [...prevFileNames, ...fileNames]);
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append("file", file);

      try {
        const profileImage = await handleUploadImage(formData);
        setFileData((prevData) => [...prevData, profileImage]);
      } catch (error) {
        console.error(`Error uploading file ${file.name}:`, error);
      }
    }
  };

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
    setIsDropdownVisible(true);
  };

  const handleMemberSelect = (member) => {
    if (selectedMembers.includes(member)) {
      setSelectedMembers(selectedMembers.filter((m) => m !== member));
    } else {
      setSelectedMembers([...selectedMembers, member]);
    }
  };

  const handleSelectAll = () => {
    if (selectedMembers.length === members.length) {
      setSelectedMembers([]);
    } else {
      setSelectedMembers(members);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});

    const formData = new FormData(e.target);

    const NewTask = {
      taskName: formData.get("taskName")?.toString().trim(),
      title: formData.get("title")?.toString().trim(),
      taskDescription: formData.get("description")?.toString().trim(),
      taskStatus: "notYet",
      dueDate: formData.get("dueDate")?.toString(),
      attachment: fileData || [],
      phaseId: Number(id),
      userIds: memberId || [],
    };

    console.log("NEW TASK :", NewTask);

    const validationResult = taskSchema.safeParse(NewTask);

    if (!validationResult.success) {
      const errorMessages = validationResult.error.errors.reduce(
        (acc, error) => {
          acc[error.path[0]] = error.message;
          return acc;
        },
        {},
      );

      console.log("VALIDATION ERRORS :", errorMessages);

      setErrors(errorMessages);

      toast.error("Please fill all required fields");

      return;
    }

    try {
      const response = await createTaskAction(NewTask);

      console.log("CREATE TASK RESPONSE :", response);

      if (response?.status === "CREATED") {
        toast.success(response?.payload || "Task created successfully");

        document.getElementById(`createTask${id}`).close();

        e.target.reset();

        setFileNames([]);
        setFileData([]);
        setSelectedMembers([]);
        setMemberId([]);
        setSearchInput("");
        setErrors({});
      } else {
        toast.error(response?.message || "Failed to create task");
      }
    } catch (error) {
      console.error("CREATE TASK ERROR :", error);

      toast.error("Something went wrong");
    }
  };

  const handleAdd = () => {
    setSearchInput(selectedMembers.map((m) => m.firstName).join(", "));
    const selectedMemberIds = selectedMembers.map((m) => m.userId);
    setMemberId(selectedMemberIds);
    setIsDropdownVisible(false);
    console.log("Selected Members:", selectedMembers);
    console.log("Selected Member IDs:", selectedMemberIds);
  };

  const filteredMembers = members.filter((member) =>
    member.firstName.toLowerCase().includes(searchInput.toLowerCase()),
  );

  const getRandomDefaultImage = () => {
    const defaultImages = [
      "/assets/images/default_profile_male.svg",
      "/assets/images/default_profile_female.svg",
    ];
    return defaultImages[Math.floor(Math.random() * defaultImages.length)];
  };

  return (
    <>
      <div>
        <button
          className="text-5xl text-red-600 rounded-full w-fit h-fit flex items-center justify-center hover:bg-gray-300 transition gap-2 "
          onClick={() => document.getElementById(`createTask${id}`).showModal()}
        >
          <svg
            width="23"
            height="23"
            viewBox="0 0 23 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.207 6.57605L11.207 18.5653"
              stroke="#E9612C"
              strokeWidth="2"
              strokeLinecap="square"
              strokeLinejoin="round"
            />
            <path
              d="M16.8125 12.5707L5.60371 12.5707"
              stroke="#E9612C"
              strokeWidth="2"
              strokeLinecap="square"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <dialog id={`createTask${id}`} className="modal">
        <form onSubmit={handleSubmit}>
          <div className="modal-box bg-white w-[92vw] max-w-[600px] max-h-[85vh] p-4 shadow-around rounded-3xl border overflow-y-auto">
            <div className="text-justify">
              <h1 className="ml-6 mt-2 block text-2xl font-bold text-blue-500 dark:text-white">
                Create Task
              </h1>
              <p className="text-gray-400 mt-2 ml-8">
                Kindly fill out the application form for the job<br></br>{" "}
                position, ensuring to provide thorough and detail.
              </p>
            </div>
            <div className="mt-6 mx-6 ">
              <div className="grid gap-y-3">
                <div>
                  <label
                    htmlFor="taskName"
                    className="block text-sm font-bold ml-1 mb-2 dark:text-white"
                  >
                    Task Name
                  </label>
                  <input
                    type="text"
                    id="taskName"
                    name="taskName"
                    className="shadow-sm bg-white border border-blue-300 text-blue-900 text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-[54px] p-3 pl-5 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder={`Enter task name`}
                  />
                  {errors.taskName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.taskName}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="title"
                    className="block text-sm font-bold ml-1 mb-2 dark:text-white"
                  >
                    Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    className="shadow-sm bg-white border border-blue-300 text-blue-900 text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-[54px] p-3 pl-5 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="Enter title"
                  />
                  {errors.title && (
                    <p className="text-red-500 text-xs mt-1">{errors.title}</p>
                  )}
                </div>
                <div className="flex flex-wrap items-start gap-4 sm:gap-10">
                  <div className="w-full sm:w-auto">
                    <label
                      htmlFor="start"
                      className="block text-sm font-bold ml-1 mb-2 dark:text-white"
                    >
                      Start
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-4 end-3 h-fit bg-white flex items-center pointer-events-none">
                        <svg
                          width="21"
                          height="20"
                          viewBox="0 0 21 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M2.61133 9C2.61133 7.11438 2.61133 6.17157 3.19711 5.58579C3.7829 5 4.72571 5 6.61133 5H13.6337C15.5193 5 16.4621 5 17.0479 5.58579C17.6337 6.17157 17.6337 7.11438 17.6337 9V9.16667H2.61133V9Z"
                            stroke="#797474"
                            strokeOpacity="0.75"
                            strokeWidth="1.2"
                          />
                          <rect
                            x="2.61133"
                            y="5"
                            width="15.0224"
                            height="12.5"
                            rx="2"
                            stroke="#797474"
                            strokeOpacity="0.75"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M7.61816 13.3335H12.6256"
                            stroke="#797474"
                            strokeOpacity="0.75"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M6.78418 2.5L6.78418 5.83333"
                            stroke="#797474"
                            strokeOpacity="0.75"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M13.4609 2.5L13.4609 5.83333"
                            stroke="#797474"
                            strokeOpacity="0.75"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                      <input
                        id="start"
                        type="date"
                        name="start"
                        className="shadow-sm pl-5 bg-white border border-blue-300 text-gray-900 text-paragraph16_regular rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full sm:w-[240px] h-[54px] p-2.5  dark:bg-blue-700 dark:border-blue-600 dark:placeholder-blu-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        placeholder="20/03/2024"
                      />
                    </div>
                  </div>
                  <div className="w-full sm:w-auto">
                    <label
                      htmlFor="dueDate"
                      className="block text-sm font-bold ml-1 mb-2 dark:text-white"
                    >
                      End
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-4 end-3 h-fit bg-white flex items-center pointer-events-none">
                        <svg
                          width="21"
                          height="20"
                          viewBox="0 0 21 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M2.61133 9C2.61133 7.11438 2.61133 6.17157 3.19711 5.58579C3.7829 5 4.72571 5 6.61133 5H13.6337C15.5193 5 16.4621 5 17.0479 5.58579C17.6337 6.17157 17.6337 7.11438 17.6337 9V9.16667H2.61133V9Z"
                            stroke="#797474"
                            strokeOpacity="0.75"
                            strokeWidth="1.2"
                          />
                          <rect
                            x="2.61133"
                            y="5"
                            width="15.0224"
                            height="12.5"
                            rx="2"
                            stroke="#797474"
                            strokeOpacity="0.75"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M7.61816 13.3335H12.6256"
                            stroke="#797474"
                            strokeOpacity="0.75"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M6.78418 2.5L6.78418 5.83333"
                            stroke="#797474"
                            strokeOpacity="0.75"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M13.4609 2.5L13.4609 5.83333"
                            stroke="#797474"
                            strokeOpacity="0.75"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                      <input
                        id="dueDate"
                        type="date"
                        name="dueDate"
                        className="shadow-sm pl-5 bg-white border border-blue-300 text-gray-900 text-paragraph16_regular rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full sm:w-[240px] h-[54px] p-2.5  dark:bg-blue-700 dark:border-blue-600 dark:placeholder-blu-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        placeholder="20/03/2024"
                      />
                      {errors.dueDate && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.dueDate}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="search"
                    className="block text-paragraph14_medium font-bold ml-1 mb-2 dark:text-white"
                  >
                    Member
                  </label>
                  <details className="dropdown" open={isDropdownVisible}>
                    <summary className="btn bg-white border-0 p-0 h-0 min-h-0 no-animation">
                      <div className="relative">
                        <div className="absolute inset-y-0 flex items-center start-0 ps-3 pointer-events-none ">
                          <svg
                            className="w-4 h-4 text-gray-500 dark:text-gray-400"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 20 20"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                            />
                          </svg>
                        </div>
                        <div className="absolute end-5 inset-y-0 flex items-center">
                          <svg
                            className="w-2.5 h-2.5 ms-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 10 6"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="m1 1 4 4 4-4"
                            />
                          </svg>
                        </div>
                        <div>
                          <input
                            type="search"
                            id="search"
                            value={searchInput}
                            onChange={handleSearchChange}
                            onFocus={() => setIsDropdownVisible(true)}
                            className="block w-full h-[54px] p-4 ps-10 text-paragraph16_regular text-gray-500 border border-blue-300 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-400  dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                            placeholder="Search member"
                          />
                        </div>
                      </div>
                    </summary>
                    <ul className="p-4 shadow menu dropdown-content z-[20] bg-base-100 rounded-box w-[92vw] max-w-[520px] max-h-[254px] overflow-y-auto border border-gray-50 mt-6">
                      <div className="w-full max-h-[172px] p-4 shadow-around border border-blue-300 overflow-scroll overscroll-y-auto">
                        <li>
                          <div className="flex items-center rounded hover:bg-gray-100 focus:bg-blue-600 dark:hover:bg-blue-600">
                            <input
                              type="checkbox"
                              checked={
                                selectedMembers.length === members.length
                              }
                              onChange={handleSelectAll}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-blue-700 dark:focus:ring-offset-blue-700 focus:ring-2 dark:bg-blue-600 dark:border-gray-500"
                            />
                            <div className="inline-flex items-center ml-6">
                              <Image
                                className="rounded-full h-8 w-8 me-2"
                                width={8}
                                height={8}
                                src={"/assets/All member select.svg"}
                              />
                              All members
                            </div>
                          </div>
                        </li>
                        {filteredMembers.map((member) => (
                          <li key={member.userId}>
                            <div className="flex items-center rounded hover:bg-gray-100 dark:hover:bg-gray-600">
                              <input
                                type="checkbox"
                                checked={selectedMembers.includes(member)}
                                onChange={() => handleMemberSelect(member)}
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                              />
                              <div className="inline-flex items-center ml-6">
                                <Image
                                  className="w-[32px] h-[32px] rounded-full me-2"
                                  width={32}
                                  height={32}
                                  src={
                                    member?.avatar
                                      ? mediaUrl(member.avatar)
                                      : member?.gender === "male"
                                        ? "/assets/images/default_profile_male.svg"
                                        : member?.gender === "female"
                                          ? "/assets/images/default_profile_female.svg"
                                          : getRandomDefaultImage()
                                  }
                                  alt={member.firstName}
                                />
                                {member.firstName}
                              </div>
                            </div>
                          </li>
                        ))}
                      </div>
                      <div className="mt-4 ml-2 gap-3 flex justify-end">
                        <button
                          className="py-1 px-2 rounded-md text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray-800"
                          onClick={() => setIsDropdownVisible(false)}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="py-1 px-5 rounded-md text-paragraph14_medium font-medium text-white bg-blue-600"
                          onClick={handleAdd}
                        >
                          Add
                        </button>
                      </div>
                    </ul>
                  </details>
                </div>
                <div>
                  <label
                    htmlFor="description"
                    className="block text-sm font-bold mt-3 ml-1 mb-2 dark:text-white"
                  >
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows="4"
                    className="block pl-5 p-3 w-full resize-none text-paragraph16_regular text-gray-900 bg-white rounded-lg border border-blue-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-gray-500 dark:focus:border-blue-500"
                    placeholder="Optional"
                  ></textarea>
                  {errors.taskDescription && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.taskDescription}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="upload"
                    className="block text-sm font-bold ml-1 mb-2 dark:text-white"
                  >
                    Attachment
                  </label>
                  <div className="relative">
                    <div className="absolute z-10 inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
                      <svg
                        width="27"
                        height="26"
                        viewBox="0 0 27 26"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7.15915 9.97998L4.78094 12.2827C4.45763 12.5957 4.29597 12.7523 4.18026 12.9364C4.07768 13.0996 4.00199 13.2782 3.95608 13.4655C3.9043 13.6767 3.9043 13.9017 3.9043 14.3517V18.6555C3.9043 19.6636 3.9043 20.1677 4.10049 20.5527C4.27306 20.8914 4.54842 21.1668 4.88711 21.3393C5.27216 21.5355 5.7762 21.5355 6.7843 21.5355H19.4685C20.4765 21.5355 20.9806 21.5355 21.3656 21.3393C21.7043 21.1668 21.9797 20.8914 22.1523 20.5527C22.3485 20.1677 22.3485 19.6636 22.3485 18.6555V14.3517C22.3485 13.9017 22.3485 13.6767 22.2967 13.4655C22.2508 13.2782 22.1751 13.0996 22.0725 12.9364C21.9568 12.7523 21.7951 12.5957 21.4718 12.2827L19.0936 9.97998"
                          stroke="#797474"
                          strokeOpacity="0.75"
                        />
                        <path
                          d="M22.3485 15.2324H19.4353C18.7464 15.2324 18.4019 15.2324 18.1413 15.4183C17.8807 15.6042 17.7685 15.9299 17.5443 16.5814L17.3881 17.035C17.1638 17.6864 17.0517 18.0121 16.7911 18.198C16.5305 18.3839 16.186 18.3839 15.497 18.3839H10.7557C10.0668 18.3839 9.72227 18.3839 9.46166 18.198C9.20105 18.0121 9.08892 17.6864 8.86465 17.035L8.7085 16.5814C8.48423 15.9299 8.3721 15.6042 8.11149 15.4183C7.85088 15.2324 7.5064 15.2324 6.81743 15.2324H3.9043"
                          stroke="#797474"
                          strokeOpacity="0.75"
                        />
                        <path
                          d="M19.0936 15.2321V8.55648C19.0936 8.30646 19.0936 8.18145 19.0649 8.06411C19.0394 7.96009 18.9973 7.86085 18.9403 7.77017C18.876 7.66788 18.7862 7.58092 18.6066 7.407L16.3041 5.17758C16.1322 5.0112 16.0463 4.92801 15.9468 4.86857C15.8586 4.81586 15.7628 4.77707 15.6627 4.75356C15.5499 4.72705 15.4303 4.72705 15.1911 4.72705H9.55918C8.7191 4.72705 8.29906 4.72705 7.97819 4.89054C7.69595 5.03435 7.46648 5.26382 7.32267 5.54607C7.15918 5.86693 7.15918 6.28697 7.15918 7.12705V15.2321"
                          stroke="#797474"
                          strokeOpacity="0.75"
                        />
                        <path
                          d="M14.7539 4.72718L14.7539 7.3292C14.7539 7.88925 14.7539 8.16928 14.8629 8.38319C14.9588 8.57135 15.1118 8.72433 15.2999 8.82021C15.5138 8.9292 15.7939 8.9292 16.3539 8.9292L19.0937 8.9292"
                          stroke="#797474"
                          strokeOpacity="0.75"
                        />
                      </svg>
                    </div>
                    <input
                      type="text"
                      id="upload"
                      className="relative bg-white border border-blue-300 text-gray-800 text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-[54px] ps-12 p-2.5  dark:bg-gray-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      placeholder="Upload"
                      value={fileNames.join(", ")}
                      readOnly
                    />
                    <input
                      type="file"
                      id="upload"
                      name="upload"
                      className="absolute top-0 opacity-0 bg-red-50 border border-blue-300 text-gray-800 text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-blue-500 w-full h-[54px] ps-12 p-2.5  dark:bg-gray-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      onChange={handleFileChange}
                    />
                    {errors.upload && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.upload}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <div className="mt-2 gap-3 flex justify-end">
                    <button
                      type="reset"
                      className="py-2.5 px-6 rounded-md text-paragraph14_medium font-medium border border-blue-300 bg-transparent text-gray-800"
                      onClick={() =>
                        document.getElementById(`createTask${id}`).close()
                      }
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="py-2.5 px-6 rounded-md text-paragraph14_medium font-medium text-white bg-blue-600"
                    >
                      Create
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </dialog>
    </>
  );
}

export default CreateTask;
