"use client"
import { mediaUrl } from "@/utils/mediaUrl";
import React, { useState } from 'react';
import Removemember from "@/components/Removemember";
import Link from "next/link";
import TableApplicationInEachCompany from './TableApplicationInEachCompany';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import Image from 'next/image';
import RemoveProject from '@/components/RemoveProject';
import InviteMemberForm from '@/components/InviteMemberForm';
import { format } from 'date-fns';
import { toast } from "react-toastify";
import { isCompanyAdminRole } from "@/utils/roleUtils";

const ClientCompany = ({ projectData, members, companyData, paramsCompany, isCompanyAdmin, isProjectManager, currentUserId, application }) => {
    const [toggleState, setToggleState] = useState(1);


    const toggleTab = (index) => {
        setToggleState(index);
    };
    const [searchTerm, setSearchTerm] = useState('');
    const [copied, setCopied] = useState(false);
    const companyCode = companyData?.inviteCode;
    const companyId = companyData?.companyId;
    const canSeeInviteCode = isCompanyAdmin || isProjectManager;
    const visibleMembers = members || [];
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const [projectName, setProjectName] = useState([]);
    const filterData = (term) => {
        const searchProjectName = String(term?.projectName).toLowerCase();
        const searchText = String(projectName).toLowerCase();
        const filterProjectName = searchProjectName.includes(searchText);
        return filterProjectName;
    };

    const handleGetName = (e) => {
        const term = e?.target?.value;
        setProjectName(term);
        filterData(term);
    };

    return (
        <main>
            <div>
                <div className=" lg:mx-[75%] 2xl:mx-[75%] 2xl:my-[-400px] lg:my-[-215px]">
                    <div
                        className="bg-white border border-black border-opacity-5 lg:w-[231px] md:w-40  2xl:w-[280px] 2xl:h-[90px] lg:h-[72px] shadow-md rounded-radius">
                        <div className="flex justify-between lg:my-2 2xl:my-3 2xl:mx-6 lg:mx-[16px] ">
                            <h1 className="text-primary 2xl:text-paragrqph18_regular md:text-paragraph14_medium  font-medium pt-1 md:pt-2">
                                Company Code
                            </h1>
                            {canSeeInviteCode ? (
                                <div className='h-[20px] md:pr-2 md:pt-2'>
                                    <CopyToClipboard text={companyCode} onCopy={() => { setCopied(true); toast.success("Company code copied to clipboard."); }}>
                                        <button>
                                            {copied ?
                                                (<svg
                                                    className="w-3.5 h-3.5 text-blue-700 dark:text-blue-500 bg-none transition-transform"
                                                    aria-hidden="true"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 16 12"
                                                >
                                                    <path
                                                        stroke="currentColor"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M1 5.917 5.724 10.5 15 1.5"
                                                    />
                                                </svg>) :
                                                (<img src="/assets/images/ci_copy.svg" alt="" />)}
                                        </button>
                                    </CopyToClipboard>
                                </div>
                            ) : ''}



                        </div>
                        <h1 className="lg:mx-[16px] 2xl:mx-6 md:text-paragraph14_regular font-medium my-[7px]">
                            {canSeeInviteCode ? (
                                companyCode
                            ) : (
                                <button
                                  type="button"
                                  onClick={() => toast.warning("Only a company admin or project manager can view the company code.")}
                                  className="text-left w-full"
                                >
                                  *****************
                                </button>
                            )}
                        </h1>
                    </div>
                    <div
                        className="bg-white border border-black md:w-52 md:h-56 border-opacity-5 lg:w-[231px] pb-2 2xl:w-[280px] lg:my-[19px] lg:h-[278px] 2xl:h-[320px] shadow-md rounded-radius">
                        <div className="flex items-center justify-between lg:mx-[16px] 2xl:mx-[30px] 2xl:my-[15px] md:pt-2 md:pl-3">
                            <h1 className="md:text-paragraph14_medium font-medium text-primary 2xl:text-paragrqph18_regular">
                                All Member
                            </h1>
                            {isCompanyAdmin ? <InviteMemberForm companyId={companyId} /> : ''}
                        </div>
                        <div
                            className=" lg:w-[229px] 2xl:w-[278px] absolute 2xl:h-[252px]  lg:h-[250px] no-scrollbar rounded-radius overflow-y-auto overflow-x-hidden ">
                            {visibleMembers.map((row) => (
                                <div key={row.userId} className='my-1'>
                                    <div className="2xl:mx-[235px] left-10 flex items-center px-4 absolute lg:mx-96 text-gray_slate">
                                        {isCompanyAdmin && currentUserId != null && row.userId !== currentUserId ? (
                                            <Removemember companyId={companyId} userId={row.userId} />
                                        ) : (
                                            ''
                                        )}
                                    </div>

                                    <Link href={`/userprofile/${row?.userId}`}>
                                        <div className=" w-80   ">
                                            <div className="flex py-2 lg:px-4 2xl:px-6">
                                                <div className="w-[32px] h-[32px] rounded-full overflow-hidden">
                                                    {/* <img src={row.image} alt="Profile"/> */}
                                                    <Image
                                                        className='w-[32px] h-[32px] '
                                                        src={`${row?.avatar == null ? (row?.gender === "male" ? "/assets/images/default_profile_male.svg" : (row?.gender === "female") ? "/assets/images/default_profile_female.svg" : "") : `${mediaUrl(row?.avatar)}`}`}
                                                        width={32}
                                                        height={32}
                                                        alt="profile"
                                                    ></Image>
                                                </div>
                                                <div className="px-3 bottom-1  ">
                                                    <h1 className="text-paragraph14_medium  max-w-[150px] truncat-1 line-clamp-1">
                                                        {row?.firstName} {row?.lastName}
                                                    </h1>
                                                    <p className="text-paragraph_small_regular text-gray_slate max-w-[150px] truncat-1 line-clamp-1 uppercase">
                                                        {String(row?.roleName ?? "").replaceAll("_", " ")}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className=" lg:mx-10 2xl:mx-32 2xl:my-[350px] lg:my-[110px]">
                    <div className=" flex px-3 ">
                        <div
                            className={`2xl:text-paragrqph18_regular lg:text-paragraph14_regular font-medium hover:text-primary cursor-pointer pb-2 ${toggleState === 1 ? "text-primary active" : "text-placeholder_color"
                                }`}
                            onClick={() => toggleTab(1)}
                        >
                            Project
                        </div>
                        {isCompanyAdmin ? (
                            <h2
                                className={`2xl:text-paragrqph18_regular lg:text-paragraph14_regular font-medium hover:text-primary cursor-pointer mx-10 pb-2 ${toggleState === 2 ? "text-primary active" : "text-placeholder_color"
                                    }`}
                                onClick={() => toggleTab(2)}
                            >
                                Application
                            </h2>) : ''}

                    </div>
                    {toggleState === 1 && (
                        <div className="">
                            <div className="flex py-7">
                                <div>
                                    <input
                                        type="text"
                                        value={projectName}
                                        onChange={handleGetName}
                                        placeholder="Search project name"
                                        className="pl-[49px] border border-primary border-opacity-30 lg:w-[330px] 2xl:w-[400px] lg:py-3 2xl:py-4  rounded-radius 2xl:text-paragraph16_regular lg:text-paragraph14_regular"
                                    />
                                    <svg
                                        width="25"
                                        height="26"
                                        className="2xl:bottom-10 lg:bottom-9 lg:left-4 2xl:left-5 relative"
                                        viewBox="0 0 25 26"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <ellipse
                                            cx="11.3951"
                                            cy="11.9166"
                                            rx="7.18421"
                                            ry="7.58333"
                                            stroke="#797474"
                                            stroke-opacity="0.75"
                                            strokeWidth="2"
                                        />
                                        <path
                                            d="M20.6317 21.6667L17.5527 18.4167"
                                            stroke="#797474"
                                            stroke-opacity="0.75"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </div>
                            </div>
                            <div className=" grid absolute lg:mt-[-15px] no-scrollbar overflow-auto lg:h-1/5 2xl:h-[250px]">
                                {projectData?.length > 0 ? (
                                    projectData?.filter(filterData).map((project)=>(
                                        <div key={project.projectId} className='py-1'>
                                            <div className='absolute 2xl:mx-[950px] lg:mx-[50px] lg:z-10 text-gray_slate 2xl:z-20 bg-purple-700'>
                                                <div  className="dropdown dropdown-bottom dropdown-end">
                                                    {isCompanyAdmin ? (
                                                    <RemoveProject paramsCompany={paramsCompany} members={members} projectId={project?.projectId} user={project?.user}  />
                                                ) : ''}
                                                </div>
                                            
                                            </div>
                                            <Link href={`/company/company-detail/${companyId}/project-detail/${project.projectId}`}>
                                                <div className='relative lg:w-[700px] hover:bg-gray-100 transition 2xl:w-[1000px] 2xl:h-[100px] lg:h-[80px] border border-black border-opacity-10 lg:px-4 2xl:px-5 2xl:pt-[18px] lg:pt-3 rounded-radius'>
                                                    <div className='flex w-full'>
                                                        <div className='rounded-md lg:w-[55px] 2xl:w-[70px] 2xl:h-[65px] lg:h-[53px] bg-primary p-2 text-white flex justify-center items-center'>
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="2em" height="2em" viewBox="0 0 16 16">
                                                                <path fill="currentColor" d="M1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0M1.5 1.75v12.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25H1.75a.25.25 0 0 0-.25.25M11.75 3a.75.75 0 0 1 .75.75v7.5a.75.75 0 0 1-1.5 0v-7.5a.75.75 0 0 1 .75-.75m-8.25.75a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0ZM8 3a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 3" />
                                                            </svg>
                                                        </div>
                                                        <div className='flex flex-col items-start 2xl:px-6 lg:px-4  2xl:py-2 lg:py-3'>
                                                            <h3 className='lg:text-paragraph16_medium 2xl:text-paragrqph18_regular' >{project.projectName}</h3>
                                                            <p className='text-gray-400 line-clamp-1 2xl:h-7 lg:w-[450px] 2xl:w-[730px] lg:text-paragraph14_regular lg:h-5  2xl:text-paragraph16_regular 2xl:py-2'>{project.description}</p>
                                                        </div>
                                                    </div>
                                                    <div className='absolute flex items-center text-gray-400 bottom-1  right-7 text-paragraph_small_regular'>
                                                        <svg xmlns="http://www.w3.org/2000/svg" className='lg:w-5 lg:h-5 2xl:w-6 2xl:h-6 2xl:mx-[7px]' viewBox="0 0 256 256">
                                                            <path fill="currentColor" d="M208 34h-26V24a6 6 0 0 0-12 0v10H86V24a6 6 0 0 0-12 0v10H48a14 14 0 0 0-14 14v160a14 14 0 0 0 14 14h160a14 14 0 0 0 14-14V48a14 14 0 0 0-14-14M48 46h26v10a6 6 0 0 0 12 0V46h84v10a6 6 0 0 0 12 0V46h26a2 2 0 0 1 2 2v34H46V48a2 2 0 0 1 2-2m160 164H48a2 2 0 0 1-2-2V94h164v114a2 2 0 0 1-2 2m-98-90v64a6 6 0 0 1-12 0v-54.29l-7.32 3.66a6 6 0 1 1-5.36-10.74l16-8A6 6 0 0 1 110 120m59.57 29.25L148 178h20a6 6 0 0 1 0 12h-32a6 6 0 0 1-4.8-9.6L160 142a10 10 0 1 0-16.65-11a6 6 0 1 1-10.35-6a22 22 0 1 1 36.62 24.26Z" />
                                                        </svg>
                                                        {/* <span className='lg:px-2 2xl:text-paragraph14_regular 2xl:px-6'>{project.createdAt}</span> */}
                                                        <div className="mt-2">
                                                            <p className="text-paragraph14_regular pb-1 text-gray_slate">
                                                                {format(new Date(project.createdAt), 'dd/MM/yyyy')}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>

                                    ))
                                ):(
                                <div >
                                    <img 
                                    className='2xl:w-36 md:w-36 md:mx-[200px] md:my-[90px]  2xl:mx-[500px] 2xl:my-10'
                                    src={"/assets/images/No_data_found.png"} 
                                    alt="" 
                                    />
                                </div>
                                )}

                            </div>
                        </div>
                    )}
                    {toggleState === 2 && (
                        <div>
                            <div className="flex py-7">
                                <div className="">
                                    <input
                                        type="text"
                                        placeholder="Search application name"
                                        className="pl-[49px] border border-primary border-opacity-30  lg:w-[330px] 2xl:w-[400px] lg:py-3 2xl:py-4 rounded-radius text-paragraph16_regular"
                                        value={searchTerm}
                                        onChange={handleSearchChange}
                                    />
                                    <svg
                                        width="25"
                                        height="26"
                                        className="2xl:bottom-10 2xl:left-5 relative"
                                        viewBox="0 0 25 26"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <ellipse
                                            cx="11.3951"
                                            cy="11.9166"
                                            rx="7.18421"
                                            ry="7.58333"
                                            stroke="#797474"
                                            stroke-opacity="0.75"
                                            strokeWidth="2"
                                        />
                                        <path
                                            d="M20.6317 21.6667L17.5527 18.4167"
                                            stroke="#797474"
                                            stroke-opacity="0.75"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </div>

                            </div>
                            <TableApplicationInEachCompany application={application} searchTerm={searchTerm} />
                        </div>
                    )}
                </div>
            </div>          
        </main>
    );
};

export default ClientCompany;