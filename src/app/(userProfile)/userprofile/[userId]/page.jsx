'use client'
import { mediaUrl } from "@/utils/mediaUrl";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import ExperienceCarousel from '@/components/ExperienceCarousel';
import CardRateformcompany from '@/components/CardRateformcompany';
import { getAllRateFeedbackOfUserByUserId, getAllRateFeedbackOfCompanyToUserByUserId } from '@/service/UserProfile.service';
import { getUserById } from '@/service/User.service';

const Userprofile = ({params}) => {
    console.log("parassssm",params)
    const [selectedFilter, setSelectedFilter] = useState('All');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [userData, setUserData] = useState(null);
    const [userFeedback, setUserFeedback] = useState(null);
    const [companyFeedback, setCompanyFeedback] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getUserById(params?.userId);
            setUserData(data?.payload);
            const dataUser = await getAllRateFeedbackOfUserByUserId(params?.userId);
            setUserFeedback(dataUser?.payload);
            const dataFeedback = await getAllRateFeedbackOfCompanyToUserByUserId(params?.userId);
            setCompanyFeedback(dataFeedback?.payload);
        };

        fetchData();
    }, []);

    const handleFilterChange = (filter, event) => {
        event.preventDefault();
        setSelectedFilter(filter);
        setIsDropdownOpen(false); // Close dropdown when a filter is selected
    };

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const getFilteredFeedback = () => {
        if (!companyFeedback) return [];
        if (selectedFilter === 'All') {
            return companyFeedback;
        }
        const filterMapping = {
            'Well': 5,
            'Good': 4,
            'Average': 3,
            'Fair': 2,
            'Poor': 1,
        };
        return companyFeedback.filter(feedback => feedback.rateValue === filterMapping[selectedFilter]);
    };

    const options = ['All','Well', 'Good', 'Average', 'Fair', 'Poor'];
    const colors = ['text-black','text-green-500', 'text-blue-700', 'text-orange-500', 'text-yellow-200', 'text-red-700'];

    return (
        <main>
            <div className='bg-white xl:mx-60 lg:mx-60 xl:mt-16 lg:mt-14 lg:p-4 lg:px-5 md:mx-6 md:p-0 md:mt-8  shadow-sm rounded-t-btn border border-gray-200'>
                <div className="flex rounded-t-lg sm:px-2 w-full">
                    <div className="m:rounded-full sm:relative sm:p-0 lg:top-6 lg:left-10 md:left-4 lg:p-3">
                        <Image 
                            src={
                                userData?.avatar === null 
                                    ? userData?.gender === "male" 
                                        ? "/assets/images/default_profile_male.svg" 
                                        : userData?.gender === "female" 
                                            ? "/assets/images/default_profile_female.svg" 
                                            : "" 
                                    : `${mediaUrl(userData?.avatar)}`
                            }
                            className='relative 2xl:w-[140px] 2xl:h-[142px] rounded-full border-base-200 border-2'
                            width={144}
                            height={144}
                            alt="Profile" 
                        />
                    </div>
                    <div className="w-2/3 lg:pl-16 lg:mt-10 text-center">
                        <h1 className="xl:text-header md:text-paragraph16_medium lg:ml-16 lg:text-header">
                            Hi! I'm {userData?.lastName}
                        </h1>
                    </div>
                </div>
                <div className="p-3">
                    <div className='flex flex-col lg:flex-row lg:mt-4 lg:ml-14 md:ml-4'>
                        <div className='flex flex-col md:w-1/3'>
                            <div className='py-3 md:order-none order-3'>
                                <p className='md:text-paragraph14_regular lg:text-paragraph16_medium'>{userData?.firstName} {userData?.lastName}</p>
                            </div>
                            <div className="flex items-center">
                                <img src="/assets/clarity_email-line.svg" alt="Email icon" />
                                <div className="lg:ml-2 text-gray-400 lg:text-paragraph16_regular md:text-paragraph14_regular truncate">{userData?.email}</div>
                            </div>
                            <div className='flex'>
                                <p className='md:text-paragraph14_regular lg:text-paragraph16_medium lg:mt-3 md:mt-2'>Bio</p>
                                <p className='md:mt-5 lg:mt-7 lg:ml-2 text-start lg:text-paragraph16_regular md:text-paragraph14_regular'>{userData?.bio ? userData.bio : "No data Bio"}</p>
                            </div>
                            <div className='py-3 sm:order-none order-2 lg:mt-12 lg:ml-7 md:ml-0 md:mt-5'>
                                <h3 className='text-sub_header_medium md:text-paragraph16_medium'>Rating & Reviews</h3>
                                <div className="flex items-center mt-4">
                                    <h1 className='lg:text-5xl font-medium md:text-paragraph16_medium'>
                                        {userFeedback && userFeedback.totalCompanyRated ? (userFeedback.totalRateValue / userFeedback.totalCompanyRated).toFixed(1) : '0'}
                                    </h1>
                                    <p className="lg:ml-2 text-gray-400 lg:text-paragraph16_regular md:text-paragraph14_regular truncate"> from {userFeedback?.totalCompanyRated ? userFeedback.totalCompanyRated : '0'} users</p>
                                </div>
                                <p className='lg:ml-2 text-gray-400 lg:text-paragraph16_regular md:text-paragraph14_regular truncate'>out of 5</p>
                            </div>
                        </div>
                        <div className='flex flex-col sm:w-2/3 order-first sm:order-none sm:-mt-20 md:scroll md:-mt-28 lg:ml-10 md:-ml-6'>
                            <ExperienceCarousel experiences={userData?.experience} />
                            <div className='lg:py-3 lg:mt-6'>
                                <div className='lg:flex flex-row-reverse md:mr-20'>
                                    <div className="dropdown">
                                        <div tabIndex={0} onClick={toggleDropdown} role="button" className="text-black ml-2 text-sm py-2 inline-flex items-center">
                                            <img src='/assets/Vector (3).svg' className='mr-1' alt="Filter" />
                                            Filter    
                                            <img src="/assets/Vector (4).svg" className="md:ml-2" alt="Arrow" />
                                        </div>
                                        {isDropdownOpen && (
                                            <ul className="dropdown-content z-[1] p-1 shadow bg-base-100 rounded-md w-[105px] h-[150px]">
                                                {options.map((option, index) => (
                                                    <li key={option}>
                                                        <a 
                                                            href="#" 
                                                            onClick={(event) => handleFilterChange(option, event)} 
                                                            className={`block px-0.5 py-0.5 text-center text-paragraph14_regular ${colors[index]} hover:bg-gray-100 dark:hover:bg-gray-300 dark:hover:text-white`}
                                                        >
                                                            {option}
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </div>
                                <div className="h-[483px] rounded-xl">
                                    <div className="overflow-y-auto no-scrollbar h-[483px]">
                                        <div className="mt-3">
                                            <CardRateformcompany companyToUser={getFilteredFeedback()} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>      
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Userprofile;
