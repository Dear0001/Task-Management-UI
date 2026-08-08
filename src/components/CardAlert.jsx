"use client";
import React, { useState } from "react";
import { DeletePhaseById } from "@/service/project_detail.service";

function CardAlert({ id, prop }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (id) => {
    if (isDeleting) return;
    setIsDeleting(true);
    try {
      const res = await DeletePhaseById(id);
      document.getElementById(`deletePhase${id}`).close();
      alert("Phase deleted successfully.");
      console.log("DELTEEEE", res);
    } catch (error) {
      console.error("Failed to delete phase:", error);
      alert("Failed to delete phase. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <>
        <button
          className="shadow-around bg-secondary rounded-md w-9 h-9 flex items-center justify-center hover:bg-blue-200 transition"
          onClick={() =>
            document.getElementById(`deletePhase${id}`).showModal()
          }
        >
          <svg
            width="26"
            height="20"
            viewBox="0 0 21 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.28906 12.5L9.28906 10"
              stroke="#3D7EDF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M12.6289 12.5L12.6289 10"
              stroke="#3D7EDF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M3.44141 5.83331H18.474V5.83331C18.0043 5.83331 17.7694 5.83331 17.5742 5.87258C16.7842 6.03147 16.1667 6.64895 16.0078 7.43895C15.9686 7.63418 15.9686 7.86903 15.9686 8.33874V12.6666C15.9686 14.5523 15.9686 15.4951 15.3828 16.0809C14.797 16.6666 13.8542 16.6666 11.9686 16.6666H9.94683C8.06122 16.6666 7.11841 16.6666 6.53262 16.0809C5.94684 15.4951 5.94684 14.5523 5.94684 12.6666V8.33874C5.94684 7.86903 5.94684 7.63418 5.90757 7.43895C5.74868 6.64895 5.1312 6.03147 4.3412 5.87258C4.14597 5.83331 3.91112 5.83331 3.44141 5.83331V5.83331Z"
              stroke="#3D7EDF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M9.34525 2.80883C9.44041 2.72023 9.65011 2.64194 9.94181 2.5861C10.2335 2.53027 10.5909 2.5 10.9586 2.5C11.3263 2.5 11.6837 2.53027 11.9754 2.5861C12.2671 2.64194 12.4768 2.72023 12.572 2.80883"
              stroke="#3D7EDF"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </>
      <dialog id={`deletePhase${id}`} className="modal">
        <div className="modal-box bg-white w-[92vw] max-w-[440px] p-4 shadow-around rounded-2xl border">
          <div className="flex flex-col items-center pb-10">
            <img className="mt-2" src="/assets/crisis (1) 1.svg" />
            <h5 className="mt-6 mb-1 text-xl font-medium text-rose-600 text-red-600 dark:text-white">
              Delete this Phase?
            </h5>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              You’re going to delete this phase.
            </span>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Are you sure?
            </p>

            <div>
              <form className="flex mt-6 md:mt-6 gap-7" method="dialog">
                <button
                  type="button"
                  className="py-3 px-6 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray-800"
                  onClick={() =>
                    document.getElementById(`deletePhase${id}`).close()
                  }
                >
                  Cancel
                </button>
                <button
                  type="button"
                  htmlfor={`deletePhase${id}`}
                  disabled={isDeleting}
                  className="py-3 px-6 rounded-lg text-paragraph14_medium font-medium text-white bg-red-600 disabled:opacity-60"
                  onClick={() => handleDelete(id)}
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

export default CardAlert;
