import { mediaUrl } from "@/utils/mediaUrl";

import React from "react";
import { getCompanyProfileService } from "@/service/company.service";
import Image from "next/image";
import { getAllRateAndFeedbackOfCampany } from "@/service/rate-feedback.service";
import { getPostById } from "@/service/Dashboard.service";
import TabComponent from "@/components/TabComponent";

const CompanyProfile = async ({params}) => {
    const id = params?.companyprofile; 
    const data = await getAllRateAndFeedbackOfCampany(id);
    const postData = await getPostById(id); 
    // console.log("getAllRateAndFeedbackOfCampany", data.CompanyProfile);
    // console.log("ParamInPage  : ",id)
    const newData = await getCompanyProfileService(id);
    console.log("new Data ",newData?.payload)

    // Function to generate star rating
    const generateStarRating = () => {
        const rating = Math.floor(newData?.payload?.rating);
        console.log('first', rating)
        const stars = [];
        var count = 0;
        
        for(let i = 0; i < rating; i++){
            stars.push(<Image width="22" height="22" key={i} src="/assets/Star 1.svg" className="" alt="filled star" />);
            count++;
        }
        console.log('count', count)
        if (count < 5){
            for(let i = count; i < 5; i++) {
                stars.push(<Image width="22" height="22" key={i} src="/assets/Star 2.svg" className="" alt="empty star" />);
            }
        }
        
        return stars;
    };

    return (
        <main>
            <div className="w-full max-w-[1125px] mt-6 sm:mt-10 lg:mt-14 mx-auto bg-white shadow-xl rounded-lg text-gray-900 overflow-hidden">
                <div className="rounded-t-btn h-40 sm:h-56 md:h-72 lg:h-[384px] overflow-hidden">
                    <img className="object-cover object-top w-full h-full" src={`${mediaUrl(newData?.payload?.coverImage)}`} alt="company" />
                </div>
                <div className="flex flex-wrap w-full relative -mt-12 sm:-mt-16 lg:-mt-24 rounded-btn p-4 sm:p-5 bg-white overflow-hidden">
                <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-full bg-red-200 shrink-0">
                    <Image
                        className="block mx-auto sm:mx-0 sm:shrink-0 rounded-full h-24 w-24 sm:h-32 sm:w-32 lg:h-40 lg:w-40"
                        width={160}
                        height={160}
                        src={`${mediaUrl(newData?.payload?.companyProfile)}`}
                        alt="company"
                        // fill={true}
                    />
                </div>
                    <div className="space-y-2 sm:text-left flex-1 min-w-0">
                        <div className="flex flex-col space-y-0.5 sm:ml-5 mt-2">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <p className="text-sub_header_medium max-w-full sm:max-w-[440px] text-primary">{newData?.payload?.companyName&& newData?.payload?.companyName.length > 25 ? `${newData?.payload?.companyName.slice(0, 25)}` : newData?.payload?.companyName}</p>
                                <div className='flex items-center gap-1'>
                                    {generateStarRating(newData?.payload?.rating)}
                                </div>
                            </div>
                            <div className="flex flex-col sm:flex-row flex-wrap gap-6 text-paragraph16_regular text-gray-400">
                                <div className="mt-3">
                                    <p>company</p>
                                    <p className="mt-2">Email<span className="mx-8">:</span>{newData?.payload?.email}</p>
                                    <p className="mt-2">Phone<span className="mx-6">:</span> {newData?.payload?.phone}</p>
                                    <div className="mt-2">Address<span className="mx-2">:<p className="inline-flex ml-8 max-w-60">{newData?.payload?.address}</p></span></div>
                                </div>
                                <div className="sm:pl-3">
                                    <div className="mt-4">Description<span className="mx-2">:<h3 className="inline-flex ml-3 max-w-72 overflow-y-auto no-scrollbar max-h-[140px]">{newData?.payload?.description}</h3></span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <TabComponent datas={data}/> */}
                <TabComponent allPost={postData?.payload} dataa = {data}/>
            </div>
        </main>
    );
}

export default CompanyProfile;