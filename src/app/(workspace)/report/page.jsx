
import ReportServer from '@/action/reportServerAction';

async function Report({datatableReport}) {
  console.log(datatableReport,'my data')
  return (
    <ReportServer/>
  )
}

export default Report
