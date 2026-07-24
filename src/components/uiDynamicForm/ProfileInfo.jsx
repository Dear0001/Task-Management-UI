import { mediaUrl } from "@/utils/mediaUrl";
import Image from 'next/image';
import React from 'react';

const ProfileInfo = ({getCompany}) => {
    console.log("Cosfsfjse",getCompany.payload.companyProfile)
    const data = getCompany?.payload;
    return (
        <div className="avatar flex top-8">
            <div className="w-[75px] h-[75px] bg-blue-500 rounded-full">
                <Image width={75} height={75} src={`${mediaUrl(data?.companyProfile)}`} alt="Profile" />
            </div>
            <div className='left-3 w-[300px] relative top-3 h-[85px] '>
                <h1 className='font-bold text-label_color text-paragraph18_regular'>{data.companyName}</h1>
                <div className='pt-3 items-center'>
                    <div className="flex bg-white border rounded-radius text-primary border-primary w-[85px]">
                        <svg width="20" height="18" className='top-[3px] left-1 relative' viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.52634 1.27881C4.20449 1.27881 1.50195 4.14673 1.50195 7.67185C1.50195 11.197 4.20449 14.0649 7.52634 14.0649C10.8482 14.0649 13.5507 11.197 13.5507 7.67185C13.5507 4.14673 10.8482 1.27881 7.52634 1.27881ZM2.70683 7.67185C2.70683 7.09712 2.80081 6.5454 2.96648 6.02948L3.91171 7.03255L5.11658 8.31116V9.58977L6.32146 10.8684L6.9239 11.5077V12.7422C4.55089 12.4257 2.70683 10.2751 2.70683 7.67185ZM11.3398 10.7872C10.9464 10.4509 10.35 10.2291 9.93609 10.2291V9.58977C9.93609 9.25066 9.80915 8.92544 9.58319 8.68565C9.35723 8.44587 9.05077 8.31116 8.73122 8.31116H6.32146V6.39324C6.64102 6.39324 6.94748 6.25853 7.17344 6.01875C7.3994 5.77896 7.52634 5.45374 7.52634 5.11464V4.47533H8.12878C8.44833 4.47533 8.7548 4.34062 8.98075 4.10084C9.20671 3.86105 9.33365 3.53583 9.33365 3.19672V2.93397C11.0976 3.6941 12.3458 5.53018 12.3458 7.67185C12.3457 8.80003 11.9918 9.89608 11.3398 10.7872Z" fill="#3D7EDF" />
                        </svg>
                        <span className='px-2'>Public</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileInfo;
