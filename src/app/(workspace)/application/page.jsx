"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getAllApplies } from "@/service/application.Service";
import Image from "next/image";

function Application() {
  const [applyData, setApplyData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [startDate, setStartDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  useEffect(() => {
    async function fetchApplies() {
      const applies = await getAllApplies();
      setApplyData(applies);
      setFilteredData(applies);
    }
    fetchApplies();
  }, []);
  console.log("applyData", applyData);
  console.log("filteredData", filteredData);

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    filterData(term, selectedCompany, startDate, selectedStatus);
  };

  const handleCompanyClick = (companyName) => {
    const nextCompany = companyName === "All" ? "" : companyName;
    setSelectedCompany(nextCompany);
    filterData(searchTerm, nextCompany, startDate, selectedStatus);
  };

  const handleStatusChange = (status) => {
    const nextStatus = status === "All" ? "" : status;
    setSelectedStatus(nextStatus);
    filterData(searchTerm, selectedCompany, startDate, nextStatus);
  };

  const handleStartDateChange = (e) => {
    const date = e.target.value;
    setStartDate(date);
    filterData(searchTerm, selectedCompany, date, selectedStatus);
  };

  const filterData = (term, company, start, status) => {
    let filtered = applyData;

    if (term) {
      filtered = filtered.filter((item) =>
        item.title.toLowerCase().includes(term.toLowerCase()),
      );
    }

    if (company) {
      filtered = filtered.filter((item) => item.companyName === company);
    }

    if (status) {
      filtered = filtered.filter((item) => {
        const itemStatus = String(item.status || "").toUpperCase();
        return itemStatus === status.toUpperCase();
      });
    }

    if (start) {
      const startDateObj = new Date(start);
      filtered = filtered.filter((item) => {
        const createdDate = new Date(item.createdAt);
        return createdDate >= startDateObj;
      });
    }

    setFilteredData(filtered);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCompany("");
    setSelectedStatus("");
    setStartDate("");
    setFilteredData(applyData);
    setCurrentPage(1);
  };

  const uniqueCompanyNames = [
    ...new Set(applyData?.map((item) => item.companyName)),
  ];

  const totalPages = filteredData?.length
    ? Math.ceil(filteredData.length / itemsPerPage)
    : 0;
  const hasPagination = totalPages > 0;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = hasPagination
    ? filteredData?.slice(indexOfFirstItem, indexOfLastItem)
    : [];

  const paginate = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPageNumbersToShow = 10;

    if (totalPages <= maxPageNumbersToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 5) {
        for (let i = 1; i <= 7; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      } else if (currentPage > totalPages - 5) {
        pageNumbers.push(1);
        pageNumbers.push("...");
        for (let i = totalPages - 6; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        pageNumbers.push(1);
        pageNumbers.push("...");
        for (let i = currentPage - 2; i <= currentPage + 2; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      }
    }

    return pageNumbers;
  };
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const formattedDate = `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear() % 100}`;
    return formattedDate;
  };

  const normalizeStatus = (status) =>
    String(status || "")
      .trim()
      .replace(/[_\s-]+/g, " ")
      .toUpperCase();

  const getStatusBadgeClass = (status) => {
    const normalizedStatus = normalizeStatus(status);

    if (
      normalizedStatus.includes("PENDING") &&
      normalizedStatus.includes("OWNER")
    ) {
      return "bg-orange-100 text-orange-700";
    }
    if (normalizedStatus.includes("PENDING")) {
      return "bg-yellow-100 text-yellow-700";
    }
    if (
      normalizedStatus.includes("ACCEPT") ||
      normalizedStatus.includes("APPROVE")
    ) {
      return "bg-green-100 text-green-700";
    }
    if (
      normalizedStatus.includes("REJECT") ||
      normalizedStatus.includes("DECLINE")
    ) {
      return "bg-red-100 text-red-700";
    }
    return "bg-gray-100 text-gray-700";
  };

  const getStatusLabel = (status, viewCondition) => {
    const normalizedStatus = normalizeStatus(status);
    const normalizedViewCondition = String(viewCondition || "")
      .trim()
      .toUpperCase();

    if (normalizedViewCondition === "OWNER_PENDING_APPROVAL") {
      return "Waiting your approval";
    }
    if (normalizedViewCondition === "PM_PENDING_REVIEW") {
      return "Waiting your review";
    }

    if (
      normalizedStatus.includes("PENDING") &&
      normalizedStatus.includes("OWNER")
    )
      return "Pending: action required by owner";
    if (normalizedStatus.includes("PENDING")) return "Pending: PM approval";
    if (
      normalizedStatus.includes("ACCEPT") ||
      normalizedStatus.includes("APPROVE")
    )
      return "Accepted";
    if (
      normalizedStatus.includes("REJECT") ||
      normalizedStatus.includes("DECLINE")
    )
      return "Rejected";
    return status || "Unknown";
  };

  const statusOptions = [
    "All",
    "PENDING",
    "PENDING_OWNER_APPROVAL",
    "ACCEPTED",
    "REJECTED",
  ];

  return (
    <div className="min-h-[811px] bg-white mx-4 sm:mx-6 lg:mx-11 mt-6 lg:mt-11 p-4 shadow-sm rounded-t-btn border border-gray-200">
      <div className="lg:mx-8">
        <h1 className="block mt-4 md:text-sub_header_medium text-primary dark:text-white">
          Application
        </h1>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between mt-6">
          <div className="relative max-w-xl">
            <input
              className="appearance-none text-sm md:text-base p-4 pl-10 text-gray_slate border border-gray-200 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-300 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 w-full md:w-[355px] h-[43px]"
              id="search"
              type="search"
              placeholder="Search application"
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <div className="absolute inset-y-0 left-0 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 ml-4 text-placeholder_color hover:text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between text-base text-gray-700 md:gap-8">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="text-gray_slate justify-between bg-white border border-gray-200 text-sm shadow-sm rounded-lg px-4 py-2.5 inline-flex items-center w-full sm:w-[218px] h-[43px]"
              >
                Company Name
                <img src="/assets/Vector (1).svg" className="md:ml-14" />
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content z-[1] p-2 shadow bg-base-100 rounded-box w-[218px] h-[120px] mt-1 overflow-x-auto"
              >
                <li onClick={() => handleCompanyClick("All")}>
                  <div className="flex items-center mt-3 hover:cursor-pointer">
                    <input
                      id={`all`}
                      type="radio"
                      name="company-radio"
                      className="w-4 h-4 ml-2 text-blue-600 bg-white border-gray-500 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-blue-600 dark:border-gray-600"
                    />
                    <label
                      htmlFor={`all`}
                      className="text-gray-900 ms-2 text-paragraph14_regular dark:text-gray-300"
                    >
                      All
                    </label>
                  </div>
                </li>
                {uniqueCompanyNames?.map((item, index) => (
                  <li key={index} onClick={() => handleCompanyClick(item)}>
                    <div className="flex items-center mt-3 hover:cursor-pointer">
                      <input
                        id={`company-radio-${index}`}
                        type="radio"
                        value={item}
                        name="company-radio"
                        className="w-4 h-4 ml-2 text-blue-600 bg-white border-gray-500 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-blue-600 dark:border-gray-600"
                      />
                      <label
                        htmlFor={`company-radio-${index}`}
                        className="text-gray-900 ms-2 text-paragraph14_regular dark:text-gray-300"
                      >
                        {item}
                      </label>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center w-full sm:w-auto">
              <select
                value={selectedStatus || "All"}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="text-gray-900 text-paragraph14_regular bg-white border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 block px-2.5 py-2.5 w-full sm:w-[230px] h-[43px]"
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status === "All"
                      ? "All Status"
                      : status === "PENDING"
                        ? "Pending: PM approval"
                        : status === "PENDING_OWNER_APPROVAL"
                          ? "Pending: owner approval"
                          : status}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center w-full sm:w-auto">
              <input
                type="date"
                id="start"
                className="text-gray-900 text-paragraph14_regular bg-white border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 block px-2.5 py-2.5 w-full sm:w-[218px] h-[43px]"
                placeholder="Start Date"
                value={startDate}
                onChange={handleStartDateChange}
              />
            </div>
          </div>
        </div>
        <div className="relative mt-6 overflow-x-auto shadow-sm md:rounded-t-lg">
          {currentItems && currentItems.length > 0 ? (
            <table className="w-full text-left text-gray-500 border border-blue-100 xl:max-w-full lg:w-full md:w-full rtl:text-right dark:text-gray-400">
              <thead className="text-gray-700 uppercase bg-blue-100 text-paragraph14_medium md:text-paragraph14_medium lg:text-paragraph14_medium rounded-t-btn dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-6 py-4 text-center">
                    ID
                  </th>
                  <th scope="col" className="px-6 py-4 text-center">
                    Title
                  </th>
                  <th scope="col" className="px-6 py-4 text-center">
                    Company Name
                  </th>
                  <th scope="col" className="px-6 py-4 text-center">
                    Application Name
                  </th>
                  <th scope="col" className="px-6 py-4 text-center">
                    Apply at
                  </th>
                  <th scope="col" className="px-6 py-4 text-center">
                    Approval Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {currentItems?.map((row, key) => (
                  <tr
                    key={row?.applyId}
                    className="bg-white border-b border-blue-100 text-paragraph14_regular xl:text-paragraph14_regular lg:text-paragraph14_regular md:text-paragraph_small_regular dark:bg-gray-800"
                  >
                    <td
                      scope="row"
                      className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      <Link href={`/application/${row.applyId}`}>
                        {key + 1}
                      </Link>
                    </td>
                    <td
                      scope="row"
                      className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      <Link href={`/application/${row.applyId}`}>
                        {row.title}
                      </Link>
                    </td>
                    <td
                      scope="row"
                      className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      <Link href={`/application/${row.applyId}`}>
                        {row.companyName}
                      </Link>
                    </td>
                    <td
                      scope="row"
                      className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      <Link href={`/application/${row.applyId}`}>
                        {row.firstName} {row.lastName}
                      </Link>
                    </td>
                    <td
                      scope="row"
                      className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      <Link href={`/application/${row.applyId}`}>
                        {row.createdAt.split("T")[0]}
                      </Link>
                    </td>
                    <td
                      scope="row"
                      className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      <Link href={`/application/${row.applyId}`}>
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusBadgeClass(row.status)}`}
                        >
                          {getStatusLabel(row.status, row.viewCondition)}
                        </span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="relative flex justify-center p-20 mt-16">
              <Image
                src={`/assets/images/No_data_found.png`}
                width={300}
                height={300}
                alt="no data"
              />
            </div>
          )}
        </div>
        {hasPagination && (
          <div className="flex justify-end">
            <div className="flex items-center justify-center mt-4">
              <button
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-4 py-2 bg-blue-500 text-white rounded-md ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                Previous
              </button>
              <div className="flex items-center mx-4">
                {renderPageNumbers().map((number, index) => (
                  <button
                    key={index}
                    onClick={() => number !== "..." && paginate(number)}
                    className={`px-3 py-2 mx-1 ${number === currentPage ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"} rounded-md`}
                    disabled={number === "..."}
                  >
                    {number}
                  </button>
                ))}
              </div>
              <button
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 bg-blue-500 text-white  rounded-md ${currentPage === totalPages ? " opacity-50 cursor-not-allowed" : ""}`}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Application;
