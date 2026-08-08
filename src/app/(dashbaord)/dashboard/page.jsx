import DashboardCalendarComponent from "@/components/DashboardCalendarComponent";

import Image from "next/image";
import Link from "next/link";
import CompanyTable from "@/components/CompanyTable";
import ReportDetailsPopup from "@/components/ReportDetailsPopup";
import {
  GetAllCompany,
  GetAllCounts,
  GetAllOwnCompany,
  GetAllProjects,
  GetAllReport,
  GetAllTask,
} from "@/service/Dashboard.service";


const Dashboard = async () => {
  const dataCount = await GetAllCounts();
  const dataProject = await GetAllProjects();
  const dataTask = await GetAllTask();
  const dataReport = await GetAllReport();
  // console.log("dataReport" , dataReport);
  const dataAllcompany = await GetAllCompany();
  const dataAllOwncompany = await GetAllOwnCompany();
  const hasNoCompany =
    (dataAllcompany?.payload?.length ?? 0) === 0 &&
    (dataAllOwncompany?.payload?.length ?? 0) === 0;
  const formatDate = (dateTimeStr) => {
    const date = new Date(dateTimeStr);
    
    // Extract parts of the date
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = date.getUTCFullYear();
    
    return `${day}/${month}/${year}`;
  };
  return (
    <main className="px-4 sm:px-6 lg:px-10 xl:px-[50px] py-4 sm:py-6 lg:py-[26px] w-full">
      <div>
        <h1 className="text-primary text-header">Dashboard</h1>
        {hasNoCompany && (
          <div className="mt-[24px] rounded-[15px] border border-primary bg-primary/5 px-[24px] py-[18px] flex items-center justify-between">
            <div>
              <p className="text-paragraph16_medium text-primary">
                You&apos;re not part of a company yet.
              </p>
              <p className="text-paragraph14_regular text-placeholder_color">
                Join a company with an invite code, or create your own to get started.
              </p>
            </div>
            <Link
              href="/company"
              className="text-paragraph14_medium text-white bg-primary rounded-[8px] px-[18px] py-[10px] whitespace-nowrap"
            >
              Join or create a company
            </Link>
          </div>
        )}
        <div className="flex flex-col lg:flex-row mt-6 lg:mt-[38px] gap-6 lg:gap-10">
          <div className="w-full lg:w-[75%]">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 xl:gap-[28px]">
              <div className="w-full bg-primary rounded-[15px] px-[29px] py-[25px]">
                <div className="h-[34%]">
                  <Image
                  src={"/assets/icons/vector_company.svg"}
                  height={30}
                  width={34} 
                />
                </div>
                
                <div className="text-paragraph16_medium pt-[10px] text-white leading-9">
                  Companies <br />
                  Involved
                </div>
                <p className="text-header text-white pt-[14px]">
                  {dataCount?.payload?.companyCount}
                </p>
              </div>
              <div className="w-full bg-[#1DBFC4] rounded-[15px] px-[29px] py-[25px]">
                <div className="h-[34%]">
                  <Image
                    src={"/assets/icons/project_involed.svg"}
                    height={32}
                    width={36} 
                  />
                </div>
                
                <div className="text-paragraph16_medium pt-[10px] text-white leading-9">
                  Project <br />
                  Involved
                </div>
                <p className="text-header text-white pt-[14px]">
                  {dataCount?.payload?.projectCount}
                </p>
              </div>
              <div className="w-full bg-[#ED686D] rounded-[15px] px-[29px] py-[25px]">
                <div className="h-[34%]">
                  <Image
                    src={"/assets/icons/task_involved.svg"}
                    height={26}
                    width={30} 
                  />
                </div>
                
                <div className="text-paragraph16_medium pt-[10px] text-white leading-9">
                  Task <br />
                  Involved
                </div>
                <p className="text-header text-white pt-[14px]">
                  {dataCount?.payload?.taskCount}
                </p>
              </div>
              <div className="w-full bg-assent rounded-[15px] px-[29px] py-[25px]">
                <div className="h-[34%] flex items-center">
                  <Image
                    src={"/assets/icons/bug_involved.svg"}
                    height={30}
                    width={34} 
                  />
                </div>
                <div className="text-paragraph16_medium pt-[10px] text-white leading-9">
                  Bug <br />
                  Report
                </div>
                <p className="text-header text-white pt-[14px]">
                  {dataCount?.payload?.reportCount}
                </p>
              </div>
            </div>
            <div className="mt-[31px] border rounded-[15px] pb-[26px] px-[30px] h-[396px] no-scrollbar overflow-y-auto">
              <CompanyTable
                datacompany={dataAllcompany}
                datamycompany={dataAllOwncompany}
              />
            </div>
            <div  className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-[31px]">
              {/* Project */}
              <div className="shadow-around rounded-[15px]  px-[30px] h-[314px] overflow-auto no-scrollbar">
                <div className="flex justify-between sticky z-10 pt-[26px] pb-[12px] top-0 bg-white">
                  <hr className="w-full border-primary absolute border-b-2 top-[100px]" />
                  <div className="text-paragraph16_medium text-primary">
                    Projects
                  </div>
                  <img
                    className=""
                    src="/assets/icons/project.svg"
                    alt="company"
                  />
                </div>
                <table className="w-full relative z-0">
                  <thead className="sticky z-10 text-paragraph14_medium top-[60px] bg-white">
                    <tr>
                      <th className="py-3 px-6 text-left">Id</th>
                      <th className="py-3 px-6 text-left">Project Name</th>
                      <th className="py-3 px-4 text-left">Company Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataProject?.payload?.length > 0 ? (
                      dataProject?.payload?.map((project, index) => (
                        <tr key={index}>
                          <td className="py-3 px-6 text-left">{index+1}</td>
                          <td className="text-paragraph14_medium py-3 px-6 text-left">
                            {project?.projectName && project?.projectName.length > 20 ? `${project?.projectName.slice(0, 20)}` : project?.projectName}
                          </td>
                          <td className="text-paragraph14_regular py-3 px-4 text-left">
                            {project?.companyName && project?.companyName.length > 20 ? `${project?.companyName.slice(0, 20)}` : project?.companyName}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                      <td
                        colSpan="5"
                        className="text-center py-8 text-gray-400 text-xl">
                        <p>No data project</p>
                      </td>
                    </tr>
                    )}
                  </tbody>
                </table>
              </div>
              {/* Task */}
              <div className="shadow-around rounded-[15px]  px-[30px] h-[314px] overflow-auto no-scrollbar">
                <div className="flex justify-between sticky z-10 pt-[26px] pb-[8px] top-0 bg-white">
                  <hr className="w-full border-primary absolute border-b-2 top-[100px]" />
                  <div className="text-paragraph16_medium text-primary">
                    Task
                  </div>
                  <img
                    className=""
                    src="/assets/icons/task_in_db.svg"
                    alt="company"
                  />
                </div>
                <table className="w-full relative z-0">
                  <thead className="sticky z-10 text-start text-paragraph14_medium top-[60px] bg-white">
                    <tr >
                      <th className="py-3 px-6 text-left">Id</th>
                      <th className="py-3 px-6 text-left">Task Name</th>
                      <th className="py-3 px-4 text-center"> Due Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataTask?.payload?.length > 0 ? (
                      dataTask?.payload?.map((task, index) => (
                        <tr  key={index}>
                          <td className="py-3 px-6 text-left">{index+1}</td>
                          <td className="text-paragraph14_medium py-3 px-6 text-left">
                            {task.taskName && task.taskName.length > 20 ? `${task.taskName.slice(0, 20)}` : task.taskName}
                          </td>
                          <td className="text-paragraph14_regular py-3 px-4 text-center">
                            {formatDate(task.dueDate)}
                          </td>
                        </tr>
                      ))
                    ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="text-center py-8 text-gray-400 text-xl">
                       <p>No data task</p>
                      </td>
                    </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div >
          </div>
          <div className="bg-white w-full lg:w-[25%]">
            <div className="w-full rounded-[15px] border pt-[24px] pb-[10px]">
              <DashboardCalendarComponent className="w-full" />
            </div>
            <div className="shadow-around rounded-[15px] px-[30px] mt-[31px] h-[519px] overflow-auto no-scrollbar">
              <div className="flex justify-between mb-3 border-primary border-b-2 pt-[26px] pb-[16px] sticky top-0 bg-white">
                <span className="text-paragraph16_medium text-primary">
                  Report
                </span>
                <img
                  className=""
                  src="/assets/icons/report_in_db.svg"
                  alt="company"
                />
              </div>
              <table className="w-full">
                <tbody>
                  {dataReport?.payload?.length > 0 ? (
                    dataReport?.payload?.map((report, index) => (
                      <tr className="flex items-center py-2 mt-1" key={index}>
                        <td>
                        <ReportDetailsPopup data={report} />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="text-center py-8 text-gray-400 text-xl"
                      >
                        <p>No data report</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
