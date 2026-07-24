import React, { useState, useEffect } from 'react';
import Image from "next/image";
import { updateUserPasswordService } from '@/service/User.service';
import { toast } from 'react-toastify';

const ResetPasswordComponent = () => {
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({
      ...passwordData,
      [name]: value,
    });
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (passwordData.password !== passwordData.confirmPassword) {
      setError("New password and confirm password do not match");
      setSuccess(false);
      return;
    }

    try {
      const data = await updateUserPasswordService(passwordData);
      console.log("Password updated successfully", data);
      if (data.status !== 404 && data.status !== 400 ) {
        setError(null); // Clear any previous errors
        setSuccess(true); // Set success to true
      } else {
        setError("Current password is incorrect");
        setSuccess(false);
      }
    } catch (error) {
      setError("Failed to update password: " + error.message);
      setSuccess(false); // Set success to false
    }
  };

  useEffect(() => {
    if (success) {
      toast.success("Password updated successfully!");
    } else if (error) {
      toast.error(error);
    }
  }, [success, error]);

  return (
    <div>
      <div className="2xl:mx-[400px] 2xl:my-14">
        <Image
          className="2xl:mx-40"
          width={100}
          height={100}
          src="/assets/images/Ellipse 307.svg"
        />
        <h1 className="text-primary 2xl:text-sub_header_regular font-medium 2xl:my-5 2xl:mx-24 ">
          Change Password
        </h1>
        <p className="2xl:mx-5 2xl:my-7 ">
          <span className="pl-7">
            Manage setting for your account password
          </span>
          <br />
          <span className="2xl:pl-3">
            Make sure it's at least 15 characters OR at least 8{" "}
          </span>
          <br />
          <span className="2xl:pl-0">
            characters including a number and a lowercase letter.
          </span>
        </p>
      </div>
      <div className="2xl:mx-[300px]">
        <form onSubmit={handleUpdatePassword}>
          <div className="mb-5 flex">
            <label
              htmlFor="currentPassword"
              className="mb-2 text-paragraph16_regular text-gray-900 dark:text-white 2xl:mx-10 2xl:mt-2"
            >
              Current Password
            </label>
            <input
              type="password"
              name="currentPassword"
              placeholder="*******"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block 2xl:w-[448px] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light"
              required
            />
          </div>
          <div className="mb-5 flex">
            <label
              htmlFor="password"
              className="mb-2 text-paragraph16_regular text-gray-900 dark:text-white 2xl:mx-[52px] 2xl:mt-2"
            >
              New Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="*******"
              value={passwordData.password}
              onChange={handlePasswordChange}
              className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block 2xl:w-[450px] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light"
              required
            />
          </div>
          <div className="mb-5 flex">
            <label
              htmlFor="confirmPassword"
              className="mb-2 text-paragraph16_regular text-gray-900 dark:text-white 2xl:mx-[38px] 2xl:mt-3"
            >
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="*******"
              value={passwordData.confirmPassword}
              onChange={handlePasswordChange}
              className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block 2xl:w-[448px] p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light"
              required
            />
          </div>
          {/* {error && <p className="text-red-500">{error}</p>} */}
          <div className="flex justify-end my-5 gap-2 2xl:my-[40px] 2xl:mx-[67px]">
            <button
              type="button"
              className="bg-white cursor-pointer text-paragraph14_medium text-gray_slate font-bold py-3 px-4 border-2 rounded-radius "
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-primary text-white font-bold border-none text-paragraph14_medium px-4 py-3 rounded-radius cursor-pointer  hover:bg-blue-700 transition"
            >
              Save Change
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordComponent;
