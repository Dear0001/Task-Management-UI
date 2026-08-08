"use client";

import Image from "next/image";
import { useState } from "react";
import PhaseClientComponent from "@/components/PhaseClientComponent";
import CalendarComponent from "@/components/CalendarCompont";

export default function PhasePageClientWrapper({
  getCompany,
  projectParam,
  allproject,
  id,
  canManageProjectManager,
}) {
  const [phaseTasks, setPhaseTasks] = useState([]);

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
      <div className="w-full lg:w-[70%]">
        <PhaseClientComponent
          getCompany={getCompany}
          projectParam={projectParam}
          allproject={allproject}
          id={id}
          canManageProjectManager={canManageProjectManager}
          onTasksLoaded={setPhaseTasks}
          showPhaseCalendar={false}
        />
      </div>

      <div className="w-full lg:w-[30%]">
        <div className="mt-8">
          <CalendarComponent events={phaseTasks} />
        </div>

        <div className="p-6 bg-secondary rounded-xl mt-4">
          <Image
            src={"../../../../assets/images/img_in_project.svg"}
            width={0}
            height={401}
            alt="Project graphic"
            className="w-full mb-[14px]"
          />
        </div>
      </div>
    </div>
  );
}
