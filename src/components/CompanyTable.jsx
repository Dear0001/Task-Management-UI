"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const CompanyTable = ({ datacompany, datamycompany }) => {
  const [toggleState, setToggleState] = useState(1);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const toggleTab = (index) => {
    setToggleState(index);
  };

  if (!isMounted) {
    return null;
  }

  const formatDate = (dateTimeStr) => {
    const date = new Date(dateTimeStr);

    // Extract parts of the date and time
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = date.getUTCFullYear();
    const hours = date.getUTCHours();
    const minutes = String(date.getUTCMinutes()).padStart(2, '0');

    // Determine AM/PM
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12; // Convert to 12-hour format

    return `${day}/${month}/${year} ${formattedHours}:${minutes} ${ampm}`;
  };

  return (
    <main>
      <div className="w-full flex sticky z-10 top-0 justify-between pt-[26px] pb-[12px] bg-white">
        <hr className="w-full border-primary absolute border-b-2 top-[123px]" />
        <div className="">
          <button
            className={`mr-[28px] border-none py-2 hover:text-primary ${toggleState === 1
              ? "active text-primary text-paragraph16_medium"
              : "text-placeholder_color"
              }`}
            onClick={() => toggleTab(1)}
          >
            Company
          </button>
          <button
            className={`border-none py-2 hover:text-primary ${toggleState === 2
              ? "active text-primary text-paragraph16_medium"
              : "text-placeholder_color"
              }`}
            onClick={() => toggleTab(2)}
          >
            My Company
          </button>
        </div>
        <img
          className=""
          src="../assets/icons/company_icon.svg"
          alt="company"
        />
      </div>

      {toggleState === 1 && (
        <table className="w-full h-full mx-auto relative z-0">
          <thead className="sticky top-[80px] z-10 bg-white">
            <tr className="w-full text-paragraph14_medium">
              <th className="py-3 px-8 text-left ">Id</th>
              <th className="py-3 px-8 text-left ">Company Name</th>
              <th className="py-3 px-8 text-left">Description</th>
              <th className="py-3 px-8 text-center">Create At</th>
            </tr>
          </thead>
          <tbody className="text-paragraph14_regular ">
            {datacompany?.payload?.length > 0 ? (
              datacompany?.payload?.map((company, index) => (
                <tr key={company.companyId} className="w-full ">
                  <td className="py-3 px-8 text-left">{index + 1}</td>
                  <td className="py-3 px-8 text-left">
                    <Link href={`/company/company-detail/${company.companyId}`}>
                      <div className="flex justify-items-center gap-2">
                        <img
                          src={`${mediaUrl(company.profileImage)}`}
                          className="w-[24px] h-[24px] rounded-full"
                          alt=""
                        />
                        {company.companyName}
                      </div>
                    </Link>

                  </td>
                  <td className="py-3 px-8 text-left">{company.description && company.description.length > 25 ? `${company.description.slice(0, 25)}...` : company.description}</td>
                  <td className="py-3 px-8 text-center">{formatDate(company.createdAt)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className=" mt-[120px] absolute mx-[410px]  inline-table text-gray-400 text-2xl">
                  <p>No data company</p>
                </td>
              </tr>
            )}
          </tbody>


        </table>
      )}

      {toggleState === 2 && (
        <table className="w-full h-full relative z-0">
          <thead className="sticky top-[80px] z-10 bg-white">
            <tr className="w-full mt-2 text-center text-paragraph14_medium">
              <th className="py-3 px-8 text-left">Id</th>
              <th className="py-3 px-8 text-left">Company Name</th>
              <th className="py-3 px-8 text-left">Description</th>
              <th className="py-3 px-8 text-center">Create At</th>
            </tr>
          </thead>
          <tbody className="text-paragraph14_regular ">
            {datamycompany?.payload?.length > 0 ? (
              datamycompany?.payload?.map((company, index) => (
                <tr key={company.companyId} className="w-full ">
                  <td className="py-3 px-8 text-left">{index + 1}</td>
                  <td className="py-3 px-8 text-left">
                    <Link href={`/company/company-detail/${company.companyId}`}>
                      <div className="flex justify-items-center gap-2">
                        <img
                          src={`${mediaUrl(company.profileImage)}`}
                          className="w-[24px] h-[24px] rounded-full"
                          alt=""
                        />
                        {company.companyName && company.companyName.length > 20 ? `${company.companyName.slice(0, 20)}...` : company.companyName}
                      </div>
                    </Link>

                  </td>
                  <td className="py-3 px-8 text-left">{company.description && company.description.length > 25 ? `${company.description.slice(0, 25)}...` : company.description}</td>
                  <td className="py-3 px-8 text-center">{formatDate(company.createdAt)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className=" mt-[120px] absolute mx-[398px]  inline-table text-gray-400 text-2xl">
                 <p>No data my company</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </main>
  );
};

export default CompanyTable;
