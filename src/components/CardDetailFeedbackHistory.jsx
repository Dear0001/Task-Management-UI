"use client";
import React, { useEffect, useState } from "react";
import moment from "moment-timezone";
import HistoryCard from "./HistoryCard";

function CardDetailFeedbackHistory({ prop }) {
  console.log("History Data : ", prop);
  const [dayArray, setDayArray] = useState([]);

  const removeDuplicate = (arr) => {
    return arr?.filter((item, index) => arr.indexOf(item) === index);
  };

  useEffect(() => {
    setDayArray(
      dayArray.concat(
        prop?.payload.map((data) => data?.createdAt?.split("T")[0])
      )
    );
    console.log(
      "add array ",
      prop?.payload.map((data) => data?.createdAt?.split("T")[0])
    );
  }, [prop]);

  const dataArray = removeDuplicate(dayArray);
  console.log(dayArray, "==== lkdamdla");
  console.log("remove duplicate: ", dataArray);

  // Get the user's timezone
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const currentDateInUserTimezone = moment().tz(userTimezone);
  const yesterdayInUserTimezone = currentDateInUserTimezone.clone().subtract(1, 'days').format("YYYY-MM-DD");
  const startOfWeek = currentDateInUserTimezone.clone().startOf('week').format("YYYY-MM-DD");
  const startOfLastWeek = currentDateInUserTimezone.clone().subtract(1, 'weeks').startOf('week').format("YYYY-MM-DD");
  const endOfLastWeek = currentDateInUserTimezone.clone().subtract(1, 'weeks').endOf('week').format("YYYY-MM-DD");
  const startOfMonth = currentDateInUserTimezone.clone().startOf('month').format("YYYY-MM-DD");
  const startOfLastMonth = currentDateInUserTimezone.clone().subtract(1, 'months').startOf('month').format("YYYY-MM-DD");
  const endOfLastMonth = currentDateInUserTimezone.clone().subtract(1, 'months').endOf('month').format("YYYY-MM-DD");
  const startOfYear = currentDateInUserTimezone.clone().startOf('year').format("YYYY-MM-DD");
  const startOfLastYear = currentDateInUserTimezone.clone().subtract(1, 'years').startOf('year').format("YYYY-MM-DD");
  const endOfLastYear = currentDateInUserTimezone.clone().subtract(1, 'years').endOf('year').format("YYYY-MM-DD");

  const getDateLabel = (date) => {
    if (date === currentDateInUserTimezone.format("YYYY-MM-DD")) {
      return "Today";
    } else if (date === yesterdayInUserTimezone) {
      return "Yesterday";
    } else if (date >= startOfWeek) {
      return "This Week";
    } else if (date >= startOfLastWeek && date <= endOfLastWeek) {
      return "Last Week";
    } else if (date >= startOfMonth) {
      return "This Month";
    } else if (date >= startOfLastMonth && date <= endOfLastMonth) {
      return "Last Month";
    } else if (date >= startOfYear) {
      return "This Year";
    } else if (date >= startOfLastYear && date <= endOfLastYear) {
      return "Last Year";
    } else {
      return date;
    }
  };

  // Function to sort the dates based on the defined order
  const sortDates = (dates) => {
    return dates.sort((a, b) => {
      const labels = ["Today", "Yesterday", "This Week", "Last Week", "This Month", "Last Month", "This Year", "Last Year"];
      const labelA = getDateLabel(a);
      const labelB = getDateLabel(b);
      const indexA = labels.indexOf(labelA);
      const indexB = labels.indexOf(labelB);

      if (indexA === -1 && indexB === -1) {
        return new Date(b) - new Date(a); // Sort remaining dates in descending order
      }

      return indexA - indexB;
    });
  };

  const sortedDataArray = sortDates(dataArray);

  return (
    <div className="mt-5 overflow-auto md:h-[85%] lg:h-[377px] 2xl:h-[706px] 2xl:mx-10 no-scrollbar">
      {sortedDataArray?.map((item, index) => (
        <div key={index}>
          <h1 className="font-bold text-primary 2xl:mt-5 lg:text-paragraph16_medium 2xl:text-sub_header_regular">
            {getDateLabel(item)}
          </h1>
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {prop?.payload?.map((data, index) => (
              
                  item === data?.createdAt.split("T")[0] ? (
                    <HistoryCard data={data} />
                  ) : (
                    null
                  )
          ))}</div>
        </div>
      ))}
    </div>
  );
}

export default CardDetailFeedbackHistory;
