'use client'
import CardRecruitmentPost from '@/components/CardRecruitmentPost';
import FeedBackCard from '@/components/FeedBackCard';
import React, { useState } from 'react';

const TabComponent = ({ dataa ,allPost}) => {
    const [toggleState, setToggleState] = useState("post");
    const [selectedFilter, setSelectedFilter] = useState('All');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleTab = (index) => {
        setToggleState(index);
    };

    const handleFilterChange = (filter, event) => {
        event.preventDefault();
        setSelectedFilter(filter);
        setIsDropdownOpen(false); // Close dropdown when a filter is selected
    };

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const getFilteredFeedback = () => {
        if (selectedFilter === 'All') {
            return dataa.payload;
        }
        const filterMapping = {
            'Well': 5,
            'Good': 4,
            'Average': 3,
            'Fair': 2,
            'Poor': 1,
        };
        return dataa?.payload.filter(feedback => feedback.rateValue === filterMapping[selectedFilter]);
    };

    console.log("getAllRateAndFeedbackOfCampany in component", dataa);

    return (
        <div>
            <div>
                <div className='w-full grid grid-cols-3 mx-4 sm:mx-12 md:mx-24 lg:mx-32 xl:mx-48 text-paragraph16_medium'>
                    <div
                        className={`w-full py-[13px] text-center cursor-pointer hover:bg-gray-100 ${toggleState === "post" ? "text-primary active " : "text-black"}`}
                        onClick={() => toggleTab("post")}
                    >
                        Posts
                    </div>
                    <div
                        className={`w-full py-[13px] text-center cursor-pointer hover:bg-gray-100  ${toggleState === "feedback" ? "text-primary active " : "text-black"}`}
                        onClick={() => toggleTab("feedback")}
                    >
                        Feedback
                    </div>
                </div>
            </div>
            {toggleState === "post" && (
                <div className='px-4 sm:px-8 md:px-16 lg:px-32 xl:px-[266px]'>
                   {allPost?.length > 0 ? ( <div className="h-[600px] rounded-xl">
                        <div className="overflow-y-auto no-scrollbar pb-10 h-[600px]">
                            <div className="mt-2">
                                {allPost?.map((dataa)=>(
                                    <CardRecruitmentPost prop={dataa} />
                                ))}
                            </div>
                        </div>
                    </div>) : (<div  className='mt-16 sm:mt-24 lg:mt-[240px]'><p className='text-center text-gray-400'>This company hasn't shared any posts yet.</p></div>)}
                </div>
            )}
            {toggleState === "feedback" && (
                <div className='px-4 sm:px-8 md:px-16 lg:px-32 xl:px-[256px]'>
                    {dataa.length > 0 ? (<div className=''>
                        <div className="dropdown">
                            <div
                                tabIndex={0}
                                role="button"
                                className="text-black ml-2 text-sm py-1 mb-2 inline-flex items-center cursor-pointer"
                                onClick={toggleDropdown}
                            >
                                <img src='/assets/Vector (3).svg' className='mr-1' alt="filter icon" />Filter
                                <img src="/assets/Vector (4).svg" className="md:ml-2" alt="dropdown arrow" />
                            </div>
                            {isDropdownOpen && (
                                <ul tabIndex={0} className="dropdown-content z-[1] p-1 shadow bg-base-100 rounded-md w-[105px] h-[160px]">
                                    {['All', 'Well', 'Good', 'Average', 'Fair', 'Poor'].map((filter, index) => (
                                        <li key={index}>
                                            <button
                                                onClick={(event) => handleFilterChange(filter, event)}
                                                className="block w-full pl-5 py-0.5 text-start text-paragraph14_regular text-black hover:bg-gray-100 dark:hover:bg-gray-300 dark:hover:text-white"
                                            >
                                                {filter}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>): ("")}
                    <div className="h-[405px] rounded-xl">
                       {dataa?.payload?.length > 0 ? ( <div className="overflow-y-auto no-scrollbar h-[395px]">
                            <div className="mt-2">
                                {getFilteredFeedback().map((feedback, index) => (
                                    <div key={index} className='px-2'>
                                        <FeedBackCard prop={feedback} />
                                    </div>
                                ))}
                            </div>
                        </div>): (<div className='mt-16 sm:mt-24 lg:mt-[240px]' ><p className='text-center text-gray-400'>No reviews or ratings are available for this company at this time.</p> </div>)}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TabComponent;