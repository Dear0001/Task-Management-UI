import React from 'react';
import Image from 'next/image';

const BannerDetailTask = ({taskDetail,user}) => {
    const formatDate = (isoString) => {
        const date = new Date(isoString);        
          const options = { 
            month: 'long', 
            day: 'numeric'
          };
          return `${date.toLocaleDateString(options)}`;
      };
      const formattedCreatedAt = formatDate(taskDetail?.createdAt);
      const formattedDueDate = formatDate(taskDetail?.dueDate);

    return (
        <div className="flex flex-col pt-8 max-w-[914px] max-h-[227px] relative">
            <div
                className="flex gap-5 justify-between items-center px-8 py-0.5 mt-8 w-full rounded-3xl border border-solid bg-neutral-50 border-stone-300 max-md:flex-wrap max-md:px-5 max-md:max-w-full">
                <div className="flex flex-col self-stretch my-auto ">
                    <div className='py-3'>
                        <div className="text-xl text-placeholder_color">Welcome {user?.payload?.lastName}! To</div>
                        <div className="my-2 text-3xl font-semibold leading-2 text-primary">
                            {taskDetail?.title}
                        </div>
                        <div className="mt-3 text-base text-neutral-500">
                            Create at {formattedCreatedAt}
                        </div>
                        <div className="flex justify-start items-center gap-2 mt-12 leading-5 text-paragraph14_regular max-md:mt-10">
                            <Image alt={"a"} height={22} width={21.66}
                                loading="lazy"
                                src="/assets/icons/Calendar_duotone_line.svg"
                                className="w-[22px] text-paragraph14_regular"
                            />
                            <div className="flex-auto my-auto text-black">{formattedDueDate}</div>
                        </div>
                    </div>
                </div>
                <div className="flex z-10 flex-col self-stretch my-auto">
                    <Image alt={"a"} height={72.94} width={71.23}
                           loading="lazy"
                           src="/assets/icons/calenda.svg"
                           className="self-center aspect-[0.99] w-[81px]"
                    />
                    <Image alt={"a"} height={15} width={35}
                           loading="lazy"
                           src="/assets/icons/Thick needle.svg"
                           className="self-end mt-12 aspect-[2.33] fill-black fillOpacity-50 w-[35px] max-md:mt-10"
                    />
                </div>
                <div className="developer-icon-container" style={{marginTop: "-30px"}}>
                    <Image
                        alt="a"
                        height={253.41}
                        width={329}
                        loading="lazy"
                        src="/assets/icons/developer.svg"
                        className="rotate-10"
                    />
                </div>
            </div>
        </div>
    );
};

export default BannerDetailTask;