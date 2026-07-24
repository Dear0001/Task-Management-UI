import Image from "next/image";
import PhaseClientComponent from "@/components/PhaseClientComponent";
import ButtonBack from "@/components/ButtonBack";
import { GetAllPhaseByProjectID } from "@/service/project_detail.service";
import CalendarComponent from "@/components/CalendarCompont";
import { getAllMembersInCompany, getCompanyById } from "@/service/CompanyService";
import { User } from "@/action/User";
import { isProjectManagerRole } from "@/utils/roleUtils";

const Phase = async ({ params }) => {
  const ProId = params?.projectId;
  const companyId = params?.companyId; 
  console.log("Params in phase : ", params);
  const getallphase = await GetAllPhaseByProjectID(companyId,ProId);
  const getCompany = await getCompanyById(params.companyId)
  const membersInCompany = await getAllMembersInCompany(companyId);
  const user = await User();
  const currentUserId = user?.payload?.userId;

  let canManageProjectManager = false;
  membersInCompany?.payload?.forEach((m) => {
    if (m?.userId === currentUserId && isProjectManagerRole(m?.roleName)) {
      canManageProjectManager = true;
    }
  });
  console.log(" proejct datainpage ", getallphase)
  const id = getallphase?.payload;
  console.log("first : ", getCompany);

  return (
    <main>
      <div className="mx-28 my-10">
        <div className="w-full ">
          <div className="flex">
            <div>
              <ButtonBack />
            </div>
            <h1 className="text-sub_header_medium ml-[24px]">Project</h1>
          </div>
          <div className="mt-[25px]">
            <div className="flex gap-10">
              <div className="w-[70%]">
                <PhaseClientComponent
                  getCompany={getCompany?.payload}
                  projectParam={params}
                  allproject={getallphase}
                  id={ProId}
                  canManageProjectManager={canManageProjectManager}
                />
              </div>
              <div className="w-[30%]">
                <div>
                  <CalendarComponent />
                </div>
                <div className="p-6 bg-secondary rounded-xl mt-4">
                  <Image
                    src={"../../../../assets/images/img_in_project.svg"}
                    width={0}
                    height={401}
                    className="w-full mb-[14px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Phase;