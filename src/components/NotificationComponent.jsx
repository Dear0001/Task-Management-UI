import React, { memo, useState, useEffect } from "react";
import useSWR from "swr";
import { isToday, isYesterday, parseISO, differenceInDays } from "date-fns";
import { GetNotification } from "@/service/Notification.service";
import NotificationUserSmallCard from "./NotificationUserSmallCard";
import InfiniteScroll from "react-infinite-scroll-component";

const fetcher = async (key) => {
  if (key === "notifications") {
    return await GetNotification(1, 10);
  }
};

const NotificationComponent = () => {
  const { data: initialNotificationData, error: initialNotificationError } =
    useSWR("notifications", fetcher);
  const [notifications, setNotifications] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [limit, setLimit] = useState(10); // Initial limit

  useEffect(() => {
    if (initialNotificationData && initialNotificationData.payload) {
      setNotifications(initialNotificationData.payload);
    }
  }, [initialNotificationData]);

  const fetchMoreData = async () => {
    try {
      const newLimit = limit + 10; // Increment limit by 10
      const response = await GetNotification(1, newLimit); // Keep offset as 1, increase limit
      const newNotifications = response?.payload || [];

      if (newNotifications.length < newLimit) {
        setHasMore(false);
      } else {
        setNotifications(newNotifications);
        setLimit(newLimit); // Update the limit state
      }
    } catch (error) {
      console.error("Error fetching more notifications:", error);
      setHasMore(false); // Disable further fetching in case of error
    }
  };

  if (initialNotificationError) return <div>Failed to load notifications</div>;
  if (!initialNotificationData) return <div>Loading notifications...</div>;

  const sortedNotifications = notifications.sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );

  const groupedNotifications = {
    today: sortedNotifications.filter((notification) =>
      isToday(parseISO(notification.createdAt)),
    ),
    yesterday: sortedNotifications.filter((notification) =>
      isYesterday(parseISO(notification.createdAt)),
    ),
    thisWeek: sortedNotifications.filter((notification) => {
      const daysDifference = differenceInDays(
        new Date(),
        parseISO(notification.createdAt),
      );
      return daysDifference >= 2 && daysDifference <= 7;
    }),
    thisMonth: sortedNotifications.filter((notification) => {
      const daysDifference = differenceInDays(
        new Date(),
        parseISO(notification.createdAt),
      );
      return daysDifference >= 8 && daysDifference <= 30;
    }),
    thisYear: sortedNotifications.filter((notification) => {
      const daysDifference = differenceInDays(
        new Date(),
        parseISO(notification.createdAt),
      );
      return daysDifference >= 31 && daysDifference <= 365;
    }),
  };

  const renderNotifications = (notifications, title) => (
    <>
      {notifications.length > 0 && (
        <>
          <div className="text-paragraph16_medium text-placeholder_color pb-[10px]">
            {title}
          </div>
          {notifications.map((notification, index) => (
            <MemoizedNotificationUserSmallCard
              key={index}
              notification={notification}
            />
          ))}
        </>
      )}
    </>
  );

  return (
    <div
      id="notification-scrollable"
      className="no-scrollbar overflow-y-auto h-auto py-5"
    >
      <div className="bg-white z-10 sticky top-0">
        <h1 className="text-sub_header_medium bg-white text-primary p-[21px]">
          Notifications
        </h1>
        <hr className="w-full" />
      </div>
      <div className="h-full">
        <InfiniteScroll
          dataLength={notifications.length}
          next={fetchMoreData}
          hasMore={hasMore}
          endMessage={<p className="text-center">You're all caught up!</p>}
          loader={<p className="text-center">Loading ....</p>}
          scrollableTarget="notification-scrollable"
        >
          <div className="p-[21px] pb-0">
            {renderNotifications(groupedNotifications.today, "Today")}
            {renderNotifications(groupedNotifications.yesterday, "Yesterday")}
            {renderNotifications(groupedNotifications.thisWeek, "This Week")}
            {renderNotifications(groupedNotifications.thisMonth, "This Month")}
            {renderNotifications(groupedNotifications.thisYear, "This Year")}
            {sortedNotifications.length === 0 && (
              <div className="flex flex-col items-center justify-center text-center align-middle h-full mt-10">
                <svg
                  className="w-16 h-16 text-gray-400 mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4m0 4h.01M21 12.01a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                <p className="text-gray-600 text-lg font-medium">
                  No Notification Found
                </p>
                <p className="text-gray-500 text-sm">
                  You currently have no notifications. We'll notify you when
                  something new arrives!
                </p>
              </div>
            )}
          </div>
        </InfiniteScroll>
      </div>
    </div>
  );
};

const MemoizedNotificationUserSmallCard = memo(NotificationUserSmallCard);

export default NotificationComponent;
