'use client'
import { mediaUrl } from "@/utils/mediaUrl";
import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import LogoutComponent from './LogoutComponent'
import useSWR from 'swr';
import NotificationComponent from './NotificationComponent'
import { GetNotification } from '@/service/Notification.service'
import { User } from '@/action/User'

const fetcher = async (key) => {
  if (key === 'notifications') {
    return await GetNotification();
  } else if (key === 'user') {
    return await User();
  }
};

const Navbar = () => {
  const { data: notificationData, error: notificationError } = useSWR('notifications', fetcher, { refreshInterval: 5000 });
  const { data: userData, error: userError } = useSWR('user', fetcher);

  if (notificationError) return <div>Failed to load notifications</div>;
  if (userError) return <div>Failed to load user data</div>;

  const notifications = notificationData?.payload || [];
  const unreadCount = notifications.filter(notification => !notification.isRead).length;
  const dataUser = userData?.payload;

  return (
    <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex w-full max-w-[1920px] items-center justify-end gap-3 px-4 py-2 sm:px-5 lg:px-6">
        <div className='dropdown dropdown-end' >
          <div tabIndex={1} role="button" className="btn btn-ghost btn-circle avatar">
            <span className='absolute h-[20px] z-[10] w-[20px] flex items-center justify-center top-1 rounded-full right-[5px] text-white bg-red-500 text-[10px]'>{unreadCount}</span>
            <div className="indicator">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 " fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              <span className="top-0 w-[6px] h-[6px] bg-red-600 rounded-full"></span>
            </div>
          </div>
          <div tabIndex={1} className="bg-white dropdown-content mt-3 z-[10] shadow-around rounded-box w-[90vw] max-w-[340px] max-h-[70vh] no-scrollbar overflow-y-auto">
            <NotificationComponent />
          </div>
        </div>
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full border-blue-400 border-1">
              <Image
                src={`${dataUser?.avatar == null ? (dataUser?.gender === "male" ? "/assets/images/default_profile_male.svg" : (dataUser?.gender === "female") ? "/assets/images/default_profile_female.svg" : "") : `${mediaUrl(dataUser?.avatar)}`}`}
                width={40}
                height={40}
                className='w-10 rounded-full'
                alt=""
              />
            </div>
          </div>
          <div tabIndex={0} className="bg-white menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-md rounded-box w-64">
            <div className='p-[15px]'>
              <div className='flex pb-2'>
                <Image
                  src={`${dataUser?.avatar == null ? (dataUser?.gender === "male" ? "/assets/images/default_profile_male.svg" : (dataUser?.gender === "female") ? "/assets/images/default_profile_female.svg" : "") : `${mediaUrl(dataUser?.avatar)}`}`}
                  width={40}
                  height={40}
                  className='w-10 h-10 rounded-full'
                  alt=""
                />
                <div className='pl-5'>
                  <h1 className='text-paragraph18_regular uppercase font-semibold'>{dataUser?.firstName} {dataUser?.lastName}</h1>
                  <p className='text-placeholder_color text-paragraph16_regular'>{dataUser?.email}</p>
                </div>
              </div>
              <div>
                <Link href={"/userprofile"}>
                  <div className='flex rounded-[5px] py-[3px] mt-1 px-[12px] hover:bg-[#D9D9D9] hover:bg-opacity-60'>
                    <Image src="../../assets/icons/dropdown_navbar_user.svg" width={15} height={17} />
                    <p className='pl-[20px] text-primary text-paragraph18_regular'>My Profile</p>
                  </div>
                </Link>
              </div>
              <Link href={"/setting"}>
                <div className='flex rounded-[5px] py-[3px] mt-1 px-[12px] hover:bg-[#D9D9D9] hover:bg-opacity-60'>
                  <Image src="../../assets/icons/dropdown_navbar_setting.svg" width={15} height={17} />
                  <p className='pl-[20px] text-primary text-paragraph18_regular'>Setting</p>
                </div>
              </Link>
              <div>
                <LogoutComponent />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
