import { mediaUrl } from "@/utils/mediaUrl";
import React from "react";

const AttachmentCard = async ({
  attach,
  attachment,
  isManager = false,
  restrictedDownload = false,
}) => {
  const canDownload = !restrictedDownload || isManager;

  return (
    <div className="w-[414px] h-[77px] rounded-radius flex shadow-around ">
      <div className="p-3 border-r text-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="3em"
          height="3em"
          viewBox="0 0 256 256"
        >
          <path
            fill="currentColor"
            d="m213.66 82.34l-56-56A8 8 0 0 0 152 24H56a16 16 0 0 0-16 16v176a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V88a8 8 0 0 0-2.34-5.66M160 176H96a8 8 0 0 1 0-16h64a8 8 0 0 1 0 16m0-32H96a8 8 0 0 1 0-16h64a8 8 0 0 1 0 16m-8-56V44l44 44Z"
          />
        </svg>
      </div>
      <div className="h-full p-4 flex items-center">
        <p className="mb-1 text-paragraph16_medium max-w-[255px] overflow-hidden truncate">
          {attachment}
        </p>
      </div>
      <div className="ml-3 flex items-center">
        {canDownload ? (
          <a href={`${mediaUrl(attachment)}`} download={attachment}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 14L11.6464 14.3536L12 14.7071L12.3536 14.3536L12 14ZM12.5 5C12.5 4.72386 12.2761 4.5 12 4.5C11.7239 4.5 11.5 4.72386 11.5 5L12.5 5ZM6.64645 9.35355L11.6464 14.3536L12.3536 13.6464L7.35355 8.64645L6.64645 9.35355ZM12.3536 14.3536L17.3536 9.35355L16.6464 8.64645L11.6464 13.6464L12.3536 14.3536ZM12.5 14L12.5 5L11.5 5L11.5 14L12.5 14Z"
                fill="#222222"
              />
              <path
                d="M5 16L5 17C5 18.1046 5.89543 19 7 19L17 19C18.1046 19 19 18.1046 19 17V16"
                stroke="#222222"
              />
            </svg>
          </a>
        ) : (
          <button className="text-sm text-red-600 font-semibold" disabled>
            Manager only
          </button>
        )}
      </div>
    </div>
  );
};

export default AttachmentCard;
