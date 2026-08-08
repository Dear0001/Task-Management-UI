"use client";

import { joinCompanyByCode } from "@/service/CompanyService";
import React from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

function JoinCompanyByCode() {
  const router = useRouter();
  const handleJoinCompany = async (code) => {
    const newCode = {
      code: code.get("code"),
    };
    const res = await joinCompanyByCode(newCode);
    if (res?.status === "OK") {
      toast.success("The company was joined successfully.", { role: "alert" });
      router.refresh();
    } else {
      toast.warning(
        res?.message ||
          res?.detail ||
          "Could not join the company. Check the code and try again.",
        { role: "alert" },
      );
    }
    return res;
  };

  return (
    <>
      <div>
        <button
          className=" bg-primary hover:bg-blue-600 transition py-2 px-5 rounded-lg 2xl:py-3 2xl:px-9 2xl:rounded-radius text-paragraph14_medium font-medium text-white  "
          onClick={() =>
            document.getElementById("joncompanybycode").showModal()
          }
        >
          Join
        </button>
      </div>

      <dialog id="joncompanybycode" className="modal">
        <div className="modal-box w-[92vw] max-w-[406px] p-4 shadow-around rounded-2xl border">
          <div className="text-center">
            <h1 className="block text-xl font-bold text-primary 2xl:mb-4 dark:text-white">
              Join Compeny By Code
            </h1>
          </div>
          <div>
            <form action={handleJoinCompany} method="dialog">
              <div className="mx-3 mt-2">
                <input
                  type="text"
                  id="code"
                  name="code"
                  className="shadow-sm bg-white border border-blue-300 text-black text-paragraph16_regular rounded-lg focus:ring-blue-500 focus:border-primary block w-full h-[54px]  p-2.5 dark:bg-gray-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 "
                  placeholder="code"
                />
              </div>
              <div className="mt-3 mx-3 gap-3 flex justify-end">
                <button
                  type="reset"
                  onClick={() =>
                    document.getElementById("joncompanybycode").close()
                  }
                  className=" py-3 px-6 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray_slate"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  onClick={() =>
                    document.getElementById("joncompanybycode").close()
                  }
                  className=" py-3 px-6 rounded-lg text-paragraph14_medium font-medium text-white bg-primary"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}

export default JoinCompanyByCode;
