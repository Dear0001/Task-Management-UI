"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import React, { useState, useEffect, Suspense } from "react";
import CreateMyCompany from "@/components/CreateMyCompany";
import JoinCompanyByCode from "@/components/JoinCompanyByCode";
import { getAllCompany } from "@/service/CompanyService";
import Link from "next/link";
import ThreeDotsCompanyCard from "@/components/ThreeDotsCompanyCard";
import MemberStaticInCompanyCard from "@/components/MemberStaticInCompanyCard";
import LoadingCard from "@/components/LoadingCard";
import { isCompanyAdminRole } from "@/utils/roleUtils";

const Company = () => {
  const [companyData, setCompanyData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchData() {
      const data = await getAllCompany();
      const payload = data?.payload || [];
      setCompanyData(payload);
      setFilteredData(payload);
    }
    fetchData();
  }, []); // Empty array prevents infinite looping

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    filterData(term);
  };

  const filterData = (term) => {
    if (!term) {
      setFilteredData(companyData);
      return;
    }

    const filtered = companyData.filter((item) =>
      item.companyName?.toLowerCase().includes(term.toLowerCase()),
    );
    setFilteredData(filtered);
  };

  // Helper function to format and display the user's role in the company
  const renderUserRole = (roleName) => {
    if (!roleName) return "";

    // Normalize input string (e.g., "COMPANY_ADMIN" or "project_manager")
    const cleanRole = roleName.toString().replace(/_/g, " ").toLowerCase();

    switch (cleanRole) {
      case "company admin":
      case "admin":
        return "Company Admin";
      case "project manager":
      case "pm":
        return "Project Manager";
      case "member":
      case "employee":
        return "Member";
      default:
        // Capitalize each word as fallback (e.g., "SUPER_USER" -> "Super User")
        return cleanRole
          .split(" ")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");
    }
  };

  return (
    <div>
      <div className="border border-primary border-opacity-40 w-full max-w-[1400px] mx-auto my-6 sm:my-8 lg:my-10 2xl:my-16 bg-white rounded-radius shadow-lg">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-4 sm:px-6 lg:px-10 pt-6">
          <div>
            <div className="font-medium text-primary text-sub_header_regular">
              Company
            </div>
            <p className="text-gray_slate text-paragraph14_regular 2xl:text-paragraph16_regular mt-1">
              List card of company
            </p>
          </div>
          <div className="flex flex-rows sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <input
                value={searchTerm}
                onChange={handleSearchChange}
                type="text"
                placeholder="Search company"
                className="pl-10 pr-3 text-sm 2xl:text-paragraph16_regular rounded-radius border border-primary border-opacity-30 w-full sm:w-[220px] lg:w-[300px] 2xl:w-[380px] h-[42px] 2xl:h-[45px]"
              />
              <img
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                src="../assets/images/Search.svg"
                alt="Search"
              />
            </div>
            <JoinCompanyByCode />
            <CreateMyCompany />
          </div>
        </div>

        <hr className="border border-primary border-opacity-25 mx-4 sm:mx-6 lg:mx-10 mt-4" />

        {/* Company Cards Grid */}
        <div className="overflow-auto no-scrollbar overflow-x-hidden px-4 sm:px-6 lg:px-10 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 lg:gap-8 place-items-center">
            {filteredData.length > 0 ? (
              filteredData.map((company) => (
                <Suspense key={company.companyId} fallback={<LoadingCard />}>
                  <div className="relative w-full max-w-[290px] bg-white hover:shadow-lg transition shadow-md border rounded-radius">
                    <Link href={`/company/company-detail/${company.companyId}`}>
                      <div className="relative p-2">
                        <img
                          className="rounded-radius cursor-pointer w-full h-40 sm:h-[150px] 2xl:h-[172px] object-cover"
                          src={
                            company?.coverImage
                              ? mediaUrl(company?.coverImage)
                              : "/assets/images/default_img_company.png"
                          }
                          alt={company?.companyName}
                        />
                      </div>
                    </Link>

                    <div className="flex justify-evenly">
                      <div className="flex items-center gap-4 mt-5 relative">
                        <img
                          className="w-8 h-8 rounded-full mb-2 border object-cover"
                          src={
                            company?.profileImage
                              ? mediaUrl(company?.profileImage)
                              : "/assets/images/member.svg"
                          }
                          alt=""
                        />
                        <div className="font-medium dark:text-white">
                          <h1 className="w-40 line-clamp-1 text-paragraph14_medium font-medium text-label_color">
                            {company?.companyName}
                          </h1>
                          <p className="text-paragraph_small_regular mb-1 text-gray_slate">
                            Company
                          </p>
                        </div>
                      </div>

                      <div className="relative mt-3">
                        <div className="dropdown dropdown-bottom dropdown-end">
                          {isCompanyAdminRole(company.roleName) ? (
                            <ThreeDotsCompanyCard
                              companyId={company.companyId}
                              name={company.companyName}
                              email={company.email}
                              phone={company.phone}
                              address={company.address}
                              description={company.description}
                              coverImage={company.coverImage}
                              profileImage={company.profileImage}
                            />
                          ) : (
                            <div className="left-2 bg-white w-7 h-7" />
                          )}
                        </div>
                      </div>

                      {/* Dynamic Role Display */}
                      <div className="absolute bottom-2.5 right-5 text-paragraph14_medium text-primary font-medium">
                        {renderUserRole(company?.roleName)}
                      </div>
                    </div>

                    <div className="mx-5 relative text-paragraph14_regular line-clamp-2 2xl:line-clamp-3 min-h-10">
                      <p>{company?.description}</p>
                    </div>

                    <div>
                      <MemberStaticInCompanyCard
                        companyId={company?.companyId}
                      />
                    </div>
                  </div>
                </Suspense>
              ))
            ) : (
              <div className="col-span-full text-center py-16">
                <img
                  className="mx-auto"
                  src={"/assets/images/No_data_found.png"}
                  alt="No Data Found"
                  width={200}
                  height={200}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Company;
