import { mediaUrl } from "@/utils/mediaUrl";
import React from 'react';
import Link from "next/link";
import Image from "next/image";
import useSWR, { mutate } from 'swr';
import { formatDistanceToNow } from 'date-fns';
import { GetuserbyId } from '@/service/Notification.service';
import RemoveNotification from "./RemoveNotification";
import { markNotificationAsReadAction } from '@/action/notificationAction';
const fetcher = async (key) => {
  try {
    if (key.startsWith('user/')) {
      const userId = key.split('/')[1];
      console.log(`Fetching user data for user ID: ${userId}`);
      return await GetuserbyId(userId);
    } else if (key.startsWith('mark-read/')) {
      const notificationId = key.split('/')[1];
      console.log(`Marking notification as read for notification ID: ${notificationId}`);
      return await markNotificationAsReadAction(notificationId);
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
};

const NotificationUserSmallCard = ({ notification }) => {
  const { data: userData, error: userError } = useSWR(`user/${notification.userId}`, fetcher, { refreshInterval: 5000 });

  if (userError) {
    console.error('Error loading user data:', userError);
    return <div>Failed to load user data</div>;
  }
  if (!userData) {
    console.log('Loading user data...');
    return <div>Loading user data...</div>;
  }

  const avatarSrc = notification?.avatar === null
    ? (userData?.payload.gender === "male"
      ? "/assets/images/default_profile_male.svg"
      : "/assets/images/default_profile_female.svg")
    : `${mediaUrl(notification?.avatar)}`;

  const timeAgo = formatDistanceToNow(new Date(notification?.createdAt), { addSuffix: true });

  const redirectPath =
    notification?.status === "company"
      ? `/company/company-detail/${notification?.companyId}` //company
      : notification?.status === "phase"
      ? `/company/company-detail/${notification?.companyId}/project-detail/${notification.projectId}` //phase
      : notification?.status === "task"
      ? `/company/company-detail/${notification?.companyId}/project-detail/${notification.projectId}/task-detail/${notification.projectId}` //task
      : notification?.status === "apply"
      ? `/application/${notification?.applyId}` //apply
      : `/report`; //report

  const handleNotificationClick = async () => {
    if (!notification.isRead) {
      await fetcher(`mark-read/${notification.notificationId}`);
      mutate('notifications');
    }
  };

  return (
    <main>
      <div
        className={`flex relative w-[300px] h-fit rounded-md ${notification.isRead ? 'bg-white hover:bg-[#D9D9D9]' : 'bg-blue-100 hover:bg-blue-200'}  justify-between my-1 pl-5 p-2 `}
        onClick={handleNotificationClick}
      >
        {notification.isRead ? '':(
        <div className='absolute h-[10px] w-[10px] top-7 left-1 bg-primary rounded-full'></div>
        ) }
        <Image
          src={avatarSrc}
          width={45}
          height={45}
          className="rounded-full mr-2 h-[45px] w-[45px]"
          alt="Notification Avatar"
        />

        <Link
          href={redirectPath}
          className="text-gray-600 line-clamp-3 text-paragraph14_regular"
        >
          <div>
            <p>{notification?.description}</p>
            <p className="text-gray-400 text-paragraph_small_medium">
              {timeAgo}
            </p>
          </div>
        </Link>
        <RemoveNotification notificationId={notification?.notificationId} />
      </div>
    </main>
  );
}

export default NotificationUserSmallCard;
