"use client";

import Image from "next/image";

/**
 * Centered empty state: no errors — friendly copy + optional illustration.
 * Use whenever a list or table has zero items (not for HTTP failures).
 */
export default function EmptyState({
  title = "No data yet",
  description,
  imageSrc = "/assets/images/No_data_found.png",
  compact = false,
  className = "",
}) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center text-center ${compact ? "min-h-[160px] py-6 sm:min-h-[200px]" : "min-h-[220px] py-10 sm:min-h-[280px] sm:py-14"} px-4 transition-opacity duration-200 ${className}`}
      role="status"
    >
      <div
        className={`relative mx-auto shrink-0 ${compact ? "mb-3" : "mb-4 sm:mb-6"}`}
      >
        <Image
          src={imageSrc}
          alt=""
          width={compact ? 160 : 220}
          height={compact ? 160 : 220}
          className="mx-auto h-auto w-[min(55vw,220px)] max-w-[220px] object-contain sm:w-[min(40vw,220px)]"
          sizes="(max-width: 640px) 55vw, 220px"
          priority={false}
        />
      </div>
      <h3
        className={`text-paragraph16_medium font-semibold text-primary ${compact ? "text-sm sm:text-base" : "text-base sm:text-lg"}`}
      >
        {title}
      </h3>
      {description ? (
        <p className="mt-2 max-w-md text-paragraph14_regular text-[#858080]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
