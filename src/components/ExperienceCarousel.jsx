import React from "react";

function ExperienceCarousel({ experiences }) {
  // console.log("experiences ", experiences);

  return (
    <div className="py-3 ml-20 mt-3">
      <h3 className="text-sub_header_medium">Experience</h3>
      {experiences?.length > 0 ? (
        <div className="carousel lg:w-[536px] lg:h-[172px] md:w-[356px] gap-1 bg-white rounded-xl mt-6 border border-gray-300">
          {experiences.map((experience, index) => (
            <div
              key={index}
              id={`slide${index + 1}`}
              className="carousel-item relative w-[536px] h-[172px] bg-white rounded-xl"
            >
              <div className="h-[172px] w-[531px] bg-white rounded-xl">
                <div className="p-4 mt-2">
                  <p className="text-paragraph14_regular">
                    {experience.Academicyear}
                  </p>
                  <p className="text-paragraph14_regular">
                    <span className="text-paragraph16_medium text-borderInput">
                      {experience.Position}
                    </span>
                    &nbsp; at the &nbsp;
                    <span className="text-borderInput">
                      {experience.Company}
                    </span>
                  </p>
                  <p className="ml-2 mt-2 w-[380px] text-paragraph14_regular overflow-y-auto no-scrollbar h-[75px]">
                    {experience.Description}
                  </p>
                </div>
              </div>
              <div className="absolute flex justify-end transform -translate-y-1/2 left-5 right-5 top-1/2">
                <a
                  href={`#slide${((index + 1) % experiences.length) + 1}`}
                  className="btn btn-circle"
                >
                  ❯
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="carousel lg:w-[536px] lg:h-[172px] gap-1 bg-white rounded-xl mt-6 border border-gray-300">
          <div className="flex w-full items-center justify-center text-paragraph16_regular text-gray-400">
            <h1>No data experience</h1>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExperienceCarousel;
