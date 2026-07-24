"use server";
import ReportClientWorkspace from '@/clientComponent/ReportClientWorkspace';
import { GetAllReport } from "@/service/Dashboard.service";

async function ReportServer() {
  
    const datatableReport = await GetAllReport();
    console.log(datatableReport, 'here')
  return <ReportClientWorkspace datatableReport={datatableReport} />;
}

export default ReportServer;