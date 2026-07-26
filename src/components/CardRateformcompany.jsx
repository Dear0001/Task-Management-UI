import { mediaUrl } from "@/utils/mediaUrl";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';

function CardRateformcompany({ companyToUser }) {
  console.log("Get all rate and feedback of company is", companyToUser);
  const [expandedIndices, setExpandedIndices] = useState([]);

  const toggleExpand = (index) => {
    setExpandedIndices((prevIndices) =>
      prevIndices.includes(index)
        ? prevIndices.filter((i) => i !== index)
        : [...prevIndices, index]
    );
  };

  return (
    <main>
      {companyToUser?.length > 0 ? (
        <div className="px-2">
          {companyToUser?.map((feedbackItem, index) => {
            const { title, feedback, rateValue, company, createdAt } = feedbackItem;
            const formattedDate = new Date(createdAt).toLocaleDateString();

            const starImages = Array.from({ length: 5 }, (_, i) => (
              <img
                key={i}
                src={i < rateValue ? "/assets/Star 1.svg" : "/assets/Star 2.svg"}
                alt="Star"
              />
            ));

            const isExpanded = expandedIndices.includes(index);
            const wordCount = feedback?.split(/\s+/).length;
            const showButton = wordCount > 3;

            return (
              <div
                key={index}
                className="flex-col h-auto w-[610px] bg-white shadow-sm rounded-xl pl-2 border mt-3 border-gray-300"
              >
                <div className="flex justify-between p-2 my-2">
                  <div className="flex">
                    <Image
                      src={company?.companyProfile ? mediaUrl(company.companyProfile) : "/assets/images/default_img_company.png"}
                      width={55}
                      height={55}
                      className="ml-3 rounded-full"
                      alt="Profile Image"
                    />
                    <div className="px-2 mt-2">
                      <h3 className="text-paragraph18_regular font-bold">
                        {company?.companyName}
                      </h3>
                      <p className="text-sm text-gray-300">company</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end mb-9 gap-1">
                    {starImages}
                  </div>
                </div>
                <div className="pl-4">
                  <h3 className="text-paragraph18_regular font-bold">{title}</h3>
                  <div>
                    <p
                      className={`text-paragraph14_regular text-justify w-[540px]  ${
                        isExpanded ? '' : 'line-clamp-3'
                      }`}
                    >
                      {feedback}
                    </p>
                    {showButton && (
                      <button onClick={() => toggleExpand(index)} className="text-primary">
                        {isExpanded ? 'Show Less' : 'See More'}
                      </button>
                    )}
                  </div>
                </div>
                <div className="pl-4 mt-7 flex items-end text-paragraph_small_regular text-gray-400">
                  <p>Since {formattedDate}</p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div>
          <div className="text-3xl text-center mt-40 text-gray-400">
            <h1>No data feedback</h1>
          </div>
        </div>
      )}
    </main>
  );
}

export default CardRateformcompany;
