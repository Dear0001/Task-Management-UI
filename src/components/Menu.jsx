"use client";
import React, { useState } from "react";
import CardStatus from "./CardStatus";
import { deletTaskById } from "@/service/Task.Service";
function Menu({id,data,type}) {
  const [fileName, setFileName] = useState("");
  const [taskData, setTaskData] = useState(data);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
    }
  };

  console.log("firstsieiee",data)
  const handleDelete = async () => {
    const response = await deletTaskById(id);
    console.log("SUCCESS",response)
  }

  return (
    <main>
      <div className="dropdown dropdown-center dropdown-end">
        <div
          tabIndex={0}
          role="button"
          className=" rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition gap-2 m-1"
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
        <div></div>
        <ul
          tabIndex={0}
          className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-44"
        >
          <li>
           <div>
           <button
              className="text-paragraph14_regular text-primary flex items-center justify-center  transition gap-2 "
              onClick={() => document.getElementById("updatTask").showModal()}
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
              Edit task
            </button>
           </div>
          </li>
          
          <li>
          <CardStatus type={type} />
          </li>
          <li>
            <button onClick={() => document.getElementById(`deleteTask${id}`).showModal()}>
              <div
                className="text-paragraph14_regular text-red-600 rounded-md flex items-center justify-cente transition gap-2"
                
              >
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
                    stroke-linecap="round"
                  />
                  <path
                    d="M12.6289 12.5L12.6289 10"
                    stroke="#ff0000"
                    strokeWidth="2"
                    stroke-linecap="round"
                  />
                  <path
                    d="M3.44141 5.83331H18.474V5.83331C18.0043 5.83331 17.7694 5.83331 17.5742 5.87258C16.7842 6.03147 16.1667 6.64895 16.0078 7.43895C15.9686 7.63418 15.9686 7.86903 15.9686 8.33874V12.6666C15.9686 14.5523 15.9686 15.4951 15.3828 16.0809C14.797 16.6666 13.8542 16.6666 11.9686 16.6666H9.94683C8.06122 16.6666 7.11841 16.6666 6.53262 16.0809C5.94684 15.4951 5.94684 14.5523 5.94684 12.6666V8.33874C5.94684 7.86903 5.94684 7.63418 5.90757 7.43895C5.74868 6.64895 5.1312 6.03147 4.3412 5.87258C4.14597 5.83331 3.91112 5.83331 3.44141 5.83331V5.83331Z"
                    stroke="#ff0000"
                    strokeWidth="2"
                    stroke-linecap="round"
                  />
                  <path
                    d="M9.34525 2.80883C9.44041 2.72023 9.65011 2.64194 9.94181 2.5861C10.2335 2.53027 10.5909 2.5 10.9586 2.5C11.3263 2.5 11.6837 2.53027 11.9754 2.5861C12.2671 2.64194 12.4768 2.72023 12.572 2.80883"
                    stroke="#ff0000"
                    strokeWidth="2"
                    stroke-linecap="round"
                  />
                </svg>
                Remove
              </div>
            </button>
          </li>
        </ul>
        <dialog id="updatTask" className="modal overflow-y-auto">
          <div className="modal-box bg-white w-[92vw] max-w-[600px] max-h-[85vh] p-4 overscroll-y-auto shadow-around rounded-3xl border overflow-y-auto">
            <div className="text-justify">
              <h1 className="ml-6 mt-2 block text-2xl font-bold text-blue-500 dark:text-white">
                Update Task
              </h1>
              <p className="text-gray-400 mt-3 ml-8">
                Kindly fill out the application form for the job<br></br>{" "}
                position, ensuring to provide thorough and detail.
              </p>
            </div>

            <div action="" className="mt-7 mx-6">
              <form action="">
                <div className="grid gap-y-5">
                  <div>
                    <label
                      for="title"
                      className="block text-sm font-bold ml-1 mb-2 dark:text-white"
                    >
                      Task Name
                    </label>
                    <input
                      type="text"
                      id="title"
                      name="title"

                      className="pl-5 shadow-sm bg-white border border-blue-300 text-blue-900 text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-[54px] p-3 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      placeholder="title"
                    />
                  </div>

                  <div className="flex flex-wrap items-start gap-4 sm:gap-10">
                    <div className="w-full sm:w-auto">
                      <label
                        for="date"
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
                              stroke-opacity="0.75"
                              strokeWidth="1.2"
                            />
                            <rect
                              x="2.61133"
                              y="5"
                              width="15.0224"
                              height="12.5"
                              rx="2"
                              stroke="#797474"
                              stroke-opacity="0.75"
                              strokeWidth="1.2"
                            />
                            <path
                              d="M7.61816 13.3335H12.6256"
                              stroke="#797474"
                              stroke-opacity="0.75"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                            />
                            <path
                              d="M6.78418 2.5L6.78418 5.83333"
                              stroke="#797474"
                              stroke-opacity="0.75"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                            />
                            <path
                              d="M13.4609 2.5L13.4609 5.83333"
                              stroke="#797474"
                              stroke-opacity="0.75"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>
                        <input
                          id="end"
                          type="date"
                          name="end"
                          className="shadow-sm pl-5 bg-white border border-blue-300 text-gray-900 text-paragraph16_regular rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full sm:w-[240px] h-[54px] p-2.5  dark:bg-blue-700 dark:border-blue-600 dark:placeholder-blu-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                          placeholder="20/03/2024"
                        />
                      </div>
                    </div>

                    <div className="w-full sm:w-auto">
                      <label
                        for="date"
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
                              stroke-opacity="0.75"
                              strokeWidth="1.2"
                            />
                            <rect
                              x="2.61133"
                              y="5"
                              width="15.0224"
                              height="12.5"
                              rx="2"
                              stroke="#797474"
                              stroke-opacity="0.75"
                              strokeWidth="1.2"
                            />
                            <path
                              d="M7.61816 13.3335H12.6256"
                              stroke="#797474"
                              stroke-opacity="0.75"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                            />
                            <path
                              d="M6.78418 2.5L6.78418 5.83333"
                              stroke="#797474"
                              stroke-opacity="0.75"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                            />
                            <path
                              d="M13.4609 2.5L13.4609 5.83333"
                              stroke="#797474"
                              stroke-opacity="0.75"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>
                        <input
                          id="end"
                          type="date"
                          name="end"
                          className="pl-5 shadow-sm bg-white border border-blue-300 text-gray-900 text-paragraph16_regular rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full sm:w-[240px] h-[54px] p-2.5  dark:bg-blue-700 dark:border-blue-600 dark:placeholder-blu-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                          placeholder="20/03/2024"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      for="date"
                      className="block text-sm font-bold ml-1 mb-2 dark:text-white"
                    >
                      Member
                    </label>
                    <label
                      for="search"
                      className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
                    >
                      Search
                    </label>
                    {/* Edit Task */}
                    <details className="dropdown ">
                      <summary className=" btn  bg-white border-0 p-0 h-0 min-h-0 no-animation">
                        <div className="relative animate-none transform-none transition-none">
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
                              className="block w-full h-[54px] p-4 ps-10 text-paragraph16_regular text-gray-400 border border-blue-300 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-300 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                              placeholder="Search member"
                              required
                            />
                          </div>
                        </div>
                      </summary>

                      <ul className="p-4 shadow menu dropdown-content relative z-20 bg-base-100 rounded-box w-[92vw] max-w-[520px] max-h-[354px] overflow-y-auto border border-gray-50 mt-6">
                        <div className="w-full max-h-[272px] overflow-y-auto p-4 shadow-around border border-blue-300 ">
                          <li>
                            <div className="flex items-center rounded hover:bg-gray-100 dark:hover:bg-gray-600">
                              <input
                                type="checkbox"
                                checked="checked"
                                value=""
                                className=" w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                              />
                              <div className="inline-flex items-center ml-6">
                                <img
                                  className="rounded-full h-8 w-8 me-2"
                                  src={"/assets/All member select.svg"}
                                />
                                All member
                              </div>
                            </div>
                          </li>

                          <li>
                            <div className="flex items-center rounded hover:bg-gray-100 dark:hover:bg-gray-600">
                              <input
                                id="checkbox-item-1"
                                type="checkbox"
                                value=""
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                              />
                              <div className="inline-flex items-center ml-6">
                                <img
                                  className="rounded-full h-8 w-8 me-2"
                                  src={"/assets/All member select (1).svg"}
                                />
                                Sa Ta
                              </div>
                            </div>
                          </li>

                          <li>
                            <div className="flex items-center rounded hover:bg-gray-100 dark:hover:bg-gray-600">
                              <input
                                id="checkbox-item-1"
                                type="checkbox"
                                value=""
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                              />
                              <div className="inline-flex items-center ml-6">
                                <img
                                  className="rounded-full h-8 w-8 me-2"
                                  src={"/assets/All member select (2).svg"}
                                />
                                Sey Ha
                              </div>
                            </div>
                          </li>

                          <li>
                            <div className="flex items-center rounded hover:bg-gray-100 dark:hover:bg-gray-600">
                              <input
                                id="checkbox-item-1"
                                type="checkbox"
                                value=""
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                              />
                              <div className="inline-flex items-center ml-6">
                                <img
                                  className="rounded-full h-8 w-8 me-2"
                                  src={"/assets/All member select (3).svg"}
                                />
                                Yu Ta
                              </div>
                            </div>
                          </li>

                          <li>
                            <div className="flex items-center rounded hover:bg-gray-100 dark:hover:bg-gray-600">
                              <input
                                id="checkbox-item-1"
                                type="checkbox"
                                value=""
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                              />
                              <div className="inline-flex items-center ml-6">
                                <img
                                  className="rounded-full h-8 w-8 me-2"
                                  src={"/assets/All member select (4).svg"}
                                />
                                Vanty
                              </div>
                            </div>
                          </li>
                        </div>

                        <div className="mt-4 ml-2 gap-3 flex justify-end">
                          <button className=" py-1 px-2 rounded-md text-paragraph14_medium  font-medium border border-blue-300 bg-white text-gray-800">
                            Cancel
                          </button>
                          <button className=" py-1 px-5 rounded-md text-paragraph14_medium  font-medium text-white bg-blue-600">
                            Add
                          </button>
                        </div>
                      </ul>
                    </details>
                  </div>

                  <div>
                    <label
                      for="description"
                      className="block text-sm font-bold mt-3 ml-1 mb-2 dark:text-white"
                    >
                      Description
                    </label>
                    <textarea
                      id="message"
                      rows="4"
                      className="block p-2.5 pl-5 w-full h-[142px] resize-none text-paragraph16_regular text-gray-900 bg-white rounded-lg border border-blue-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-gray-500 dark:focus:border-blue-500"
                      placeholder="Optional"
                    ></textarea>
                  </div>

                  <div>
                    <label
                      for="file_input"
                      className="block text-sm font-bold ml-1 mb-2 dark:text-white"
                    >
                      Attachment
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 z-10 start-0 flex items-center ps-3.5 pointer-events-none">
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
                            stroke-opacity="0.75"
                          />
                          <path
                            d="M22.3485 15.2324H19.4353C18.7464 15.2324 18.4019 15.2324 18.1413 15.4183C17.8807 15.6042 17.7685 15.9299 17.5443 16.5814L17.3881 17.035C17.1638 17.6864 17.0517 18.0121 16.7911 18.198C16.5305 18.3839 16.186 18.3839 15.497 18.3839H10.7557C10.0668 18.3839 9.72227 18.3839 9.46166 18.198C9.20105 18.0121 9.08892 17.6864 8.86465 17.035L8.7085 16.5814C8.48423 15.9299 8.3721 15.6042 8.11149 15.4183C7.85088 15.2324 7.5064 15.2324 6.81743 15.2324H3.9043"
                            stroke="#797474"
                            stroke-opacity="0.75"
                          />
                          <path
                            d="M19.0936 15.2321V8.55648C19.0936 8.30646 19.0936 8.18145 19.0649 8.06411C19.0394 7.96009 18.9973 7.86085 18.9403 7.77017C18.876 7.66788 18.7862 7.58092 18.6066 7.407L16.3041 5.17758C16.1322 5.0112 16.0463 4.92801 15.9468 4.86857C15.8586 4.81586 15.7628 4.77707 15.6627 4.75356C15.5499 4.72705 15.4303 4.72705 15.1911 4.72705H9.55918C8.7191 4.72705 8.29906 4.72705 7.97819 4.89054C7.69595 5.03435 7.46648 5.26382 7.32267 5.54607C7.15918 5.86693 7.15918 6.28697 7.15918 7.12705V15.2321"
                            stroke="#797474"
                            stroke-opacity="0.75"
                          />
                          <path
                            d="M14.7539 4.72718L14.7539 7.3292C14.7539 7.88925 14.7539 8.16928 14.8629 8.38319C14.9588 8.57135 15.1118 8.72433 15.2999 8.82021C15.5138 8.9292 15.7939 8.9292 16.3539 8.9292L19.0937 8.9292"
                            stroke="#797474"
                            stroke-opacity="0.75"
                          />
                        </svg>
                      </div>
                      <input
                        type="text"
                        id="upload"
                        className="relative bg-white border border-blue-300 text-gray-800 text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-[54px] ps-12 p-2.5  dark:bg-gray-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        placeholder="Upload"
                        value={fileName}
                      />
                      <input
                        type="file"
                        id="upload"
                        className="absolute top-0 opacity-0 bg-red-50 border border-blue-300 text-gray-800 text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-blue-500 w-full h-[54px] ps-12 p-2.5  dark:bg-gray-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        onChange={handleFileChange}
                      />
                    </div>
                  </div>

                  <div>
                    <form
                      className="mt-2 gap-3 flex justify-end"
                      action=""
                      method="dialog"
                    >
                      <button className="py-2.5 px-6 rounded-md text-paragraph14_medium font-medium border border-blue-300 bg-transparent text-gray-800">
                        Cancel
                      </button>

                      <button className="py-2.5 px-6 rounded-md text-paragraph14_medium font-medium text-white bg-blue-600">
                        Create
                      </button>
                    </form>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </dialog>
        {/* Remove */}
        <dialog id={`deleteTask${id}`} className="modal">
          <div className="modal-box bg-white w-[92vw] max-w-[440px] p-4 shadow-around rounded-2xl border">
            <div className="flex flex-col items-center pb-10">
              <img className="mt-2" src="/assets/crisis (1) 1.svg" />
              <h5 className="mt-6 mb-1 text-xl font-medium text-rose-600 text-red-600 dark:text-white">
                Delete Feedback Task?
              </h5>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                You’re going to delete this Task.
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
                  <button className=" py-3 px-6 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray-800">
                    Cancel
                  </button>
                  <button onClick={handleDelete} className=" py-3 px-6 rounded-lg text-paragraph14_medium font-medium text-white bg-red-600">
                    Delete
                  </button>
                </form>
              </div>
            </div>
          </div>
        </dialog>
      </div>
    </main>
  );
}
export default Menu;
