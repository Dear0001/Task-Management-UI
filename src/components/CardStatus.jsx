"use client";
import { updateTaskStatus } from "@/service/project_detail.service";
import { useState } from "react";

function CardStatus({ type, data, phaseId, companyId, onStatusChanged }) {
  const [open, setOpen] = useState(true);
  const [status, setStatus] = useState();
  const taskId = data?.taskId;

  const handleOpen = () => {
    setOpen(!open);
  };

  const handleStatus = async (status) => {
    setStatus(status);
    console.log("OEUOEW", status);
    const newStatus = { taskStatus: status };
    const res = await updateTaskStatus(taskId, phaseId, companyId, newStatus);
    console.log("EYEYYYYYYYY", res);
    onStatusChanged?.();
  };

  return (
    <>
      <button className="" onClick={handleOpen}>
        <div
          role="button"
          className="text-paragraph14_regular text-primary flex items-center justify-center  transition gap-2 "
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
          Status
          <div className="ml-6">
            <svg
              width="5"
              height="10"
              viewBox="0 0 5 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M0 10L5 5L0 0L0 10Z" fill="#3D7EDF" />
            </svg>
          </div>
        </div>
        <ul
          className={`${open ? "hidden" : "block absolute"} ${type === "completed" ? "right-0" : "left-24"} bg-base-100 mr-36 mb-6 z-[50] menu p-1 shadow-around  rounded-lg w-[173px]`}
        >
          {type === "notYet" ? (
            " "
          ) : (
            <li>
              {/* Notyet */}
              <button
                onClick={() => handleStatus("notYet")}
                className="text-paragraph14_regular mr-3 text-[#E9612C]  rounded-md flex items-center justify-start hover:bg-orange-100 transition gap-2 m-1"
              >
                <div>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M15.8303 9.83521L17.4155 8.25C17.8051 7.86037 17.9999 7.66555 18.1227 7.46653C18.5196 6.82291 18.5196 6.01043 18.1227 5.36681C17.9999 5.16779 17.8051 4.97297 17.4155 4.58334C17.0258 4.1937 16.831 3.99888 16.632 3.87614C15.9884 3.47919 15.1759 3.47919 14.5323 3.87614C14.3333 3.99888 14.1384 4.1937 13.7488 4.58334L12.1426 6.18949C13.0231 7.70489 14.2945 8.96655 15.8303 9.83521ZM10.6881 7.64401L4.52184 13.8103L4.52183 13.8103C4.09678 14.2354 3.88425 14.4479 3.74452 14.709C3.60478 14.9701 3.54584 15.2648 3.42795 15.8543L2.89588 18.5146C2.82936 18.8472 2.7961 19.0135 2.89071 19.1081C2.98532 19.2027 3.15162 19.1694 3.48423 19.1029L6.14455 18.5709C6.734 18.453 7.02872 18.394 7.28982 18.2543C7.55092 18.1145 7.76345 17.902 8.18851 17.477L14.372 11.2935C12.8872 10.3603 11.6303 9.11191 10.6881 7.64401Z"
                      fill="#E9612C"
                    />
                  </svg>
                </div>
                <p>Not Yet</p>
              </button>
            </li>
          )}
          {type === "onProgress" ? (
            ""
          ) : (
            <li>
              {/* Onprogress */}

              <button
                onClick={() => handleStatus("onProgress")}
                className="text-paragraph14_regular text-purple-500 rounded-md flex items-center justify-center hover:bg-purple-100 transition gap-2 m-1"
              >
                <div>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 6V19"
                      stroke="#9747FF"
                      stroke-width="2"
                      stroke-linecap="round"
                    />
                    <path
                      d="M21 6L21 19"
                      stroke="#9747FF"
                      stroke-width="2"
                      stroke-linecap="round"
                    />
                    <path
                      d="M3 6L3 19"
                      stroke="#9747FF"
                      stroke-width="2"
                      stroke-linecap="round"
                    />
                    <path
                      d="M21 19C21 19 20 17 16.5 17C13 17 12 19 12 19"
                      stroke="#9747FF"
                      stroke-width="2"
                      stroke-linecap="round"
                    />
                    <path
                      d="M12 19C12 19 11 17 7.5 17C4 17 3 19 3 19"
                      stroke="#9747FF"
                      stroke-width="2"
                      stroke-linecap="round"
                    />
                    <path
                      d="M21 6C21 6 20 4 16.5 4C13 4 12 6 12 6"
                      stroke="#9747FF"
                      stroke-width="2"
                      stroke-linecap="round"
                    />
                    <path
                      d="M12 6C12 6 11 4 7.5 4C4 4 3 6 3 6"
                      stroke="#9747FF"
                      stroke-width="2"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <p>On progress</p>
              </button>
            </li>
          )}
          {type === "completed" ? (
            ""
          ) : (
            <li>
              {/* Completed */}
              <button
                onClick={() => handleStatus("completed")}
                className="text-paragraph14_regular mr-3 text-green-500 rounded-md flex items-center justify-center hover:bg-green-100 transition gap-2 m-1"
              >
                <div className="">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M6.5 16H16C17.8856 16 18.8284 16 19.4142 15.4142C20 14.8284 20 13.8856 20 12V7C20 5.11438 20 4.17157 19.4142 3.58579C18.8284 3 17.8856 3 16 3H8C6.11438 3 5.17157 3 4.58579 3.58579C4 4.17157 4 5.11438 4 7V18.5C4 17.1193 5.11929 16 6.5 16ZM16.4142 9.41421C17.1953 8.63317 17.1953 7.36684 16.4142 6.58579C15.6332 5.80474 14.3668 5.80474 13.5858 6.58579L11 9.17157L10.4142 8.58579C9.63317 7.80474 8.36684 7.80474 7.58579 8.58579C6.80474 9.36683 6.80474 10.6332 7.58579 11.4142L8.87868 12.7071C10.0503 13.8787 11.9497 13.8787 13.1213 12.7071L16.4142 9.41421Z"
                      fill="#2EB26D"
                    />
                    <path
                      d="M19.4142 15.4142L18.7071 14.7071L18.7071 14.7071L19.4142 15.4142ZM19.4142 3.58579L18.7071 4.29289L18.7071 4.29289L19.4142 3.58579ZM16.4142 6.58579L17.1213 5.87868L17.1213 5.87868L16.4142 6.58579ZM16.4142 9.41421L15.7071 8.70711L16.4142 9.41421ZM13.5858 6.58579L12.8787 5.87868L13.5858 6.58579ZM11 9.17157L10.2929 9.87868L11 10.5858L11.7071 9.87868L11 9.17157ZM10.4142 8.58579L9.70711 9.29289H9.70711L10.4142 8.58579ZM7.58579 8.58579L8.29289 9.29289L8.29289 9.29289L7.58579 8.58579ZM7.58579 11.4142L8.29289 10.7071V10.7071L7.58579 11.4142ZM8.87868 12.7071L8.17157 13.4142L8.87868 12.7071ZM13.1213 12.7071L12.4142 12L13.1213 12.7071ZM16 15H6.5V17H16V15ZM18.7071 14.7071C18.631 14.7832 18.495 14.8774 18.0613 14.9357C17.5988 14.9979 16.9711 15 16 15V17C16.9145 17 17.701 17.0021 18.3278 16.9179C18.9833 16.8297 19.6117 16.631 20.1213 16.1213L18.7071 14.7071ZM19 12C19 12.9711 18.9979 13.5988 18.9357 14.0613C18.8774 14.495 18.7832 14.631 18.7071 14.7071L20.1213 16.1213C20.631 15.6117 20.8297 14.9833 20.9179 14.3278C21.0021 13.701 21 12.9145 21 12H19ZM19 7V12H21V7H19ZM18.7071 4.29289C18.7832 4.36902 18.8774 4.50496 18.9357 4.9387C18.9979 5.40121 19 6.02892 19 7H21C21 6.08546 21.0021 5.29896 20.9179 4.67221C20.8297 4.01669 20.631 3.38834 20.1213 2.87868L18.7071 4.29289ZM16 4C16.9711 4 17.5988 4.00212 18.0613 4.06431C18.495 4.12262 18.631 4.21677 18.7071 4.29289L20.1213 2.87868C19.6117 2.36902 18.9833 2.17027 18.3278 2.08214C17.701 1.99788 16.9145 2 16 2V4ZM8 4H16V2H8V4ZM5.29289 4.29289C5.36902 4.21677 5.50496 4.12262 5.9387 4.06431C6.40121 4.00212 7.02892 4 8 4V2C7.08546 2 6.29896 1.99788 5.67221 2.08214C5.01669 2.17027 4.38834 2.36902 3.87868 2.87868L5.29289 4.29289ZM5 7C5 6.02892 5.00212 5.40121 5.06431 4.9387C5.12262 4.50496 5.21677 4.36902 5.29289 4.29289L3.87868 2.87868C3.36902 3.38834 3.17027 4.01669 3.08214 4.67221C2.99788 5.29896 3 6.08546 3 7H5ZM5 18.5V7H3V18.5H5ZM6.5 17C5.67157 17 5 17.6716 5 18.5H3C3 20.433 4.567 22 6.5 22V20C6.22386 20 6 19.7761 6 19.5H4.5C4.5 19.2239 4.72386 19 5 19V17Z"
                      fill="#2EB26D"
                    />
                  </svg>
                </div>
                <p>Completed</p>
              </button>
            </li>
          )}
        </ul>
      </button>
    </>
  );
}

export default CardStatus;
