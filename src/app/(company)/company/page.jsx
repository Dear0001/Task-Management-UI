"use client";
import { mediaUrl } from "@/utils/mediaUrl";
import React, { useState, useEffect, Suspense } from "react";
import CreateCompany from "@/components/CreateCompany";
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
      setCompanyData(data?.payload);
      setFilteredData(data?.payload);   
    }
    fetchData();
  }, [companyData]);
  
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
      item.companyName.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredData(filtered);
  };


  return (
    <main>
      <div>
        <div className="border border-primary border-opacity-40 lg:w-[92%] 2xl:w-[85%]   2xl:h-[815px] bg-white 2xl:mx-32 2xl:mt-16 lg:h-[630px] md:h-[1069px] rounded-radius shadow-lg lg:mx-12 md:mr-9 md:my-10 lg:mt-10">
          <div className="flex justify-between lg:mx-12 lg:mt-6 md:mt-6 ">
            <div className="md:ml-5 relative lg:right-7">
              <div className="font-medium text-primary text-sub_header_regular">
                Company
              </div>
              <p className="text-gray_slate md:mt-2 lg:mt-0 md:w-[200px] lg:py-2 2xl:py-3 2xl:text-paragraph16_regular md:text-paragraph14_regular ">
                List card of company
              </p>
            </div>
            <div className="relative">
              <div className="relative 2xl:left-[458px] md:right-[200px] lg:mt-3 md:mt-16 lg:left-1">
                <input
                  value={searchTerm}
                  onChange={handleSearchChange}
                  type="text"
                  placeholder="Search company"
                  className="2xl:pl-[49px] md:text-sm lg:pl-12 md:pl-10 md:rounded-md border border-primary border-opacity-30 2xl:w-[380px] 2xl:h-[45px] md:w-[280px] md:h-[35px] lg:w-[300px] 2xl:py-3 2xl:rounded-radius  2xl:text-paragraph16_regular"
                />
                <img
                  className="2xl:bottom-9 relative pl-[16px] md:bottom-8 "
                  src="../assets/images/Search.svg"
                  alt="Search"
                />
              </div>
            </div>
            <div className="lg:mx-[16%] 2xl:left-[265px] lg:mt-3 md:right-[165px]  md:mt-16 relative">
              <JoinCompanyByCode />
            </div>
            <div className="lg:mx-[-175px] relative md:right-[160px] 2xl:mx-[230px] lg:mt-3 md:mt-16">
              <CreateCompany />
            </div>
          </div>
          <hr className="border border-primary border-opacity-25 2xl:w-[93%] md:w-[490px] 2xl:mx-12 lg:mx-9  md:mx-5 lg:w-[780px]" />
          <div className="overflow-auto no-scrollbar overflow-y-auto lg:h-[487px] md:h-[877px]  2xl:h-[660px] 2xl:my-10 2xl:w-full flex justify-center overflow-x-hidden">
            <div className="grid md:grid-cols-2 md:gap-3  lg:grid-cols-3 2xl:grid-cols-4 lg:gap-5 2xl:gap-10 2xl:mb-[350px] place-items-center">
              {filteredData.length > 0 ? (
                filteredData.map((company) => (
                  <Suspense fallback={<LoadingCard/>}>
                    {/* {console.log("company",company)} */}
                  <div
                  
                    key={company.companyId}
                    className="relative 2xl:w-[290px] lg:w-[250px] md:w-[240px] md:h-[290px] lg:h-[310px] 2xl:h-[349px] bg-white hover:shadow-lg transition shadow-md border rounded-radius"
                  >
                    <Link href={`/company/company-detail/${company.companyId}`}>
                    
                      <div className="relative left-[8px] top-2">
                        <img
                          className="rounded-radius 2xl:w-[272px] cursor-pointer lg:w-[230px] md:h-[140px] md:w-[220px] lg:h-[150px] 2xl:h-[172px]"
                          src={company?.coverImage ? mediaUrl(company?.coverImage) : "/assets/images/default_img_company.png"}
                          alt={company?.companyName}
                        />
                      </div>
                      {/* {console.log(" Company Data 123", company)} */}
                    </Link>
                    <div className="flex justify-evenly ">
                      <div className="flex items-center gap-4 mt-5  relative ">
                        <img
                          className="w-8 h-8 rounded-full mb-2 border"
                          src={company?.profileImage ? mediaUrl(company?.profileImage) : "/assets/images/member.svg"}
                       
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
                            <div className=" left-2 bg-white w-7 h-7 "></div>
                          )}
                        </div>
                      </div>
                      <div className="absolute bottom-2.5 right-5 text-paragraph14_medium text-primary">
                        {isCompanyAdminRole(company?.roleName) ? "Company admin" : ""}
                      </div>
                    </div>
                    <div className="mx-5 relative text-paragraph14_regular 2xl:w-[255px] md:line-clamp-2 md:w-[200px] md:h-10  2xl:line-clamp-3 lg:line-clamp-2 lg:h-10 lg:w-[205px] 2xl:h-16">
                      <p>{company?.description} </p>
                    </div>
                    <div >
                      <MemberStaticInCompanyCard companyId={company?.companyId}/>
                      
                    </div>
                  </div>
                  </Suspense>
                ))
              ) : (
                <div className="text-center absolute mx-[165px] inline-table">
                  <img
                    className="mt-52"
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
    </main>
  );
};

export default Company;