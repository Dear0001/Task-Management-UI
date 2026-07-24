'use client'
import { mediaUrl } from "@/utils/mediaUrl";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import MemberStaticInCompanyCard from './MemberStaticInCompanyCard';
import ThreeDotsCompanyCard from './ThreeDotsCompanyCard';

const CardAllCompany = ({ companyData }) => {
  return (
    <main>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 lg:gap-5 2xl:gap-10 place-items-center">
          {companyData?.payload?.length > 0 ? (
            companyData.payload?.map((company) => (
              <div key={company.companyId} className="w-[290px] h-[349px] bg-white shadow-md border rounded-radius">
                <Link href={`/company/company-detail/${company.companyId}`}>
                  <div className="relative left-[8px] top-2">
                    <img
                      className="rounded-radius w-[272px] h-[172px]"
                      src={`${mediaUrl(company?.coverImage)}`}
                      alt={company?.companyName}
                    />
                  </div>
                </Link>

                <div className="flex justify-evenly ">

                  <div className="flex items-center gap-4 mt-5 ml-4 relative ">
                    <img className="w-8 h-8 rounded-full" src={`${mediaUrl(company?.profileImage)}`}
                      alt="" />
                    <div className="font-medium dark:text-white ">
                      <h1 className="w-44 text-paragraph14_medium font-medium text-label_color">{company?.companyName}</h1>
                      <p className="text-paragraph_small_regular mb-1 text-gray_slate">Company</p>
                    </div>

                  </div>
                  <div className="relative mt-3">
                    <div className="dropdown dropdown-bottom dropdown-end ">
                      <ThreeDotsCompanyCard companyId={company.companyId} name={company.companyName} email={company.email} phone={company.phone} address={company.address} description={company.description} coverImage={company.coverImage} profileImage={company.profileImage} />
                    </div>
                  </div>
                </div>

                <div className="mx-5 relative text-paragraph14_regular w-[255px] line-clamp-3 h-16">
                  <p>{company?.description} </p>
                </div>
                <div>
                  <MemberStaticInCompanyCard />
                </div>
              </div>
            ))
          ):(
            <div className='text-center absolute mx-[165px] my-96  inline-table'>
            <Image
                className='relative top-60'
                src={"/assets/images/No_data_found.png"}
                alt="No Data Found"
                width={250}
                height={250}
              />
            </div>
          )
        }
      </div>
    </main>
  );
};

export default CardAllCompany;