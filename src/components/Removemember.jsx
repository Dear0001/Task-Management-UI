
import { deleteMemberAction } from "@/action/member";
import React, { useState } from "react";
import { toast } from "react-toastify";


function Removemember({ userId, companyId, members }) {
  const [openRemove, setOpenRemove] = useState(true);
  const [isDropDownRemoveOpen, setIsDropdownOpen] = useState(false);

  const handleCloseRemove = () => {
    setIsDropdownOpen(!isDropDownRemoveOpen);
  }
  const handleRemoveMember = async () => {
    document.getElementById(`cardAlert${userId}${companyId}`).showModal()
    setOpenRemove(!openRemove);
    setIsDropdownOpen(false)
  }

  const handleDeleteMember = async () =>{
     const res = await deleteMemberAction(userId, companyId);
     console.log("res",res);
     if(res?.code === 200){
       toast.success("Member is removed successfully!.")
     }else{
       toast.error("Member can't removed successfully!.")
     }

  }

  return (
    <main>
      <div className="dropdown dropdown-bottom dropdown-end w-full h-full">
        <div
          tabIndex={0}
          role="button"
          className=" rounded-full right-5 top-[-8px] absolute flex items-center w-9 h-9 justify-center hover:bg-gray-200 transition  "
          onClick={handleCloseRemove}
        >
          <svg
            className=""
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
        <div>
          {isDropDownRemoveOpen && (
            <ul
              tabIndex={0}
              className="dropdown-content z-[1] menu p-1 shadow bg-base-100 rounded-md w-32"
            >

              <li>
                <div>
                  <button
                    className="text-paragraph14_regular text-red-600 rounded-md flex items-center justify-start transition px-[5px] py-[-10px]"
                    // onClick={() => document.getElementById("cardAlert").showModal()}
                    onClick={handleRemoveMember}
                  >
                    <svg
                      className="relative right-2"
                      width="23"
                      height="22"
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
                  </button>
                </div>
              </li>
            </ul>
          )}
        </div>


        {/* Remove */}
        <dialog id={`cardAlert${userId}${companyId}`} className="modal">
          <div className="absolute bg-white w-[440px] h-[270px] p-4 shadow-around top-60 rounded-md border ">
            <div className="flex flex-col items-center pb-10">
              <img className="mt-2" src="/assets/crisis (1) 1.svg" />
              <h5 className="mt-6 mb-1 text-xl font-medium text-rose-600 text-red-600 dark:text-white">
                Delete Member?
              </h5>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                You’re going to delete this member.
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
                  <button 
                  // onClick={() => deleteMemberAction(userId, companyId)}
                  onClick={handleDeleteMember}
                  className=" py-3 px-6 rounded-lg text-paragraph14_medium font-medium text-white bg-red-600">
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
export default Removemember;
