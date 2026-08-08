import Image from "next/image";
import PhasePageClientWrapper from "@/components/PhasePageClientWrapper";
import ButtonBack from "@/components/ButtonBack";
import { GetAllPhaseByProjectID } from "@/service/project_detail.service";
import {
  getAllMembersInCompany,
  getCompanyById,
} from "@/service/CompanyService";
import { User } from "@/action/User";
import { isProjectManagerRole } from "@/utils/roleUtils";

const Phase = async ({ params }) => {
  const ProId = params?.projectId;
  const companyId = params?.companyId;
  console.log("Params in phase : ", params);
  const getallphase = await GetAllPhaseByProjectID(companyId, ProId);
  const getCompany = await getCompanyById(params.companyId);
  const membersInCompany = await getAllMembersInCompany(companyId);
  const user = await User();
  const currentUserId = user?.payload?.userId;

  let canManageProjectManager = false;
  membersInCompany?.payload?.forEach((m) => {
    if (m?.userId === currentUserId && isProjectManagerRole(m?.roleName)) {
      canManageProjectManager = true;
    }
  });
  console.log(" proejct datainpage ", getallphase);
  const id = getallphase?.payload;
  console.log("first : ", getCompany);

  return (
    <>
      <div className="mx-4 sm:mx-8 lg:mx-16 xl:mx-28 my-6 lg:my-10">
        <div className="w-full ">
          <div className="flex">
            <div>
              <ButtonBack />
            </div>
            <h1 className="text-sub_header_medium ml-[24px]">Project</h1>
          </div>
          <div className="mt-[25px]">
            <PhasePageClientWrapper
              getCompany={getCompany?.payload}
              projectParam={params}
              allproject={getallphase}
              id={ProId}
              canManageProjectManager={canManageProjectManager}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Phase;
