import { User } from "@/action/User";
import ClientCompany from "@/components/ClientCompany";
import ButtonBack from "@/components/ButtonBack";
import CreateProject from "@/components/CreateProject";
import CreateRecruitmentForm from "@/components/CreateRecruitmentForm";
import EditCompany from "@/components/EditCompany";
import { getAllMembersInCompany, getCompanyById, getCurrentUserRoleInCompany } from "@/service/CompanyService";
import { getAllProject } from "@/service/project.service";
import { getApplyByCompanyId } from "@/service/apply.service"
import { isCompanyAdminRole, isProjectManagerRole } from "@/utils/roleUtils";

export default async function page({ params }) {
    const IdCompany = params?.companyId;
    const getCompany = await getCompanyById(IdCompany);
    const getMember = await getAllMembersInCompany(IdCompany);
    const currentUserRoleRes = await getCurrentUserRoleInCompany(IdCompany);
    const response = await getAllProject(IdCompany);
    console.log("AAdll",response)
    const userGetFromToken = await User();
    const dataApp = await getApplyByCompanyId(IdCompany);
    const currentUserId = userGetFromToken?.payload?.userId;

    let isCompanyAdmin = isCompanyAdminRole(currentUserRoleRes?.payload);
    let isProjectManager = isProjectManagerRole(currentUserRoleRes?.payload);

    if (!isCompanyAdmin && !isProjectManager) {
        getMember?.payload?.forEach((member) => {
            if (Number(member?.userId) === Number(currentUserId)) {
                if (isCompanyAdminRole(member?.roleName)) isCompanyAdmin = true;
                if (isProjectManagerRole(member?.roleName)) isProjectManager = true;
            }
        });
    }


    // const formatDate = (isoString) => {
    //     const date = new Date(isoString);
    //     const now = new Date();
    //     const diffTime = Math.abs(now - date);
    //     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    //     if (diffDays ==+ 1) {
    //         return '1 day ago';
    //     } else if (diffDays <= 7) {
    //         return `${diffDays} days ago`;
    //     } else if (diffDays <= 30) {
    //         const weeks = Math.floor(diffDays / 7);
    //         return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    //     } else {
    //         const options = {
    //             year: 'numeric',
    //             month: 'long',
    //             day: 'numeric'
    //         };
    //         return `Since ${date.toLocaleDateString(undefined, options)}`;
    //     }
    // };

    // const formattedCreatedAt = formatDate(getCompany?.payload?.createdAt);
    // console.log(formattedCreatedAt);
    const formatDate = (isoString) => {
        const date = new Date(isoString);
        const now = new Date();
        const diffTime = now.getTime() - date.getTime(); // Calculate difference in milliseconds
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)); // Calculate full days difference

        if (diffDays === 0) {
            const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
            if (diffHours === 0) {
                const diffMinutes = Math.floor(diffTime / (1000 * 60));
                if (diffMinutes < 1) {
                    return 'Just now';
                }
                return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
            }
            return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        } else if (diffDays === 1) {
            return '1 day ago';
        } else if (diffDays <= 7) {
            return `${diffDays} days ago`;
        } else if (diffDays <= 30) {
            const weeks = Math.floor(diffDays / 7);
            return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
        } else {
            const options = {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            };
            return `Since ${date.toLocaleDateString(undefined, options)}`;
        }
    };
    const formattedCreatedAt = formatDate(getCompany?.payload?.createdAt);
    // console.log(formattedCreatedAt)

    console.log("object", response)
    return (
        <div>
                 {/* <ToastContainer position={"top-center"} autoClose={3000}/> */}
                <div className="h-screen overflow-hidden ">
                    <div className=" ">
                        <div className="flex 2xl:mx-28  lg:mx-5 lg:my-10">
                            <ButtonBack />
                            <h1 className="2xl:text-sub_header_regular font-medium md:text-paragraph14_regular  lg:mx-6 ">
                                Company
                            </h1>
                        </div>
                        <div
                            className="bg-primary lg:my-[-25px] 2xl:my-16 rounded-radius md:w-[570px] md:h-[180px] w-[680px] 2xl:w-[1000px] lg:h-[220px] 2xl:h-[330px] lg:mx-10 2xl:mx-32">
                            <div className="mx-10 py-12 flex md:mx-5">
                                <div className="h-fit">
                                    <h1 className="lg:text-paragrqph18_regular md:text-paragraph16_regular 2xl:text-sub_header_regular 2xl:mx-10 2xl:my-5 2xl:w-96 text-white font-medium ">
                                        Welcome <br />
                                        <span className="lg:top-2 2xl:top-5 relative">
                                            {getCompany?.payload?.companyName}
                                        </span>{" "}
                                    </h1>
                                    <p className="lg:my-5 2xl:my-12 2xl:mx-10 lg:text-paragraph_small_regular 2xl:text-paragraph14_regular text-white">
                                        Created {formattedCreatedAt}
                                    </p>
                                    <div className="flex 2xl:mx-10">
                                        <div>{isCompanyAdmin ? (
                                            <CreateProject members={getMember?.payload} companyId={IdCompany} currentUserId={currentUserId} />
                                        ) : ''}
                                        </div>
                                        <div className="mx-3 ">
                                            {(isCompanyAdmin || isProjectManager) ? (<CreateRecruitmentForm getCompany={getCompany} />) : ''}
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="relative lg:bottom-[8px] lg:left-16 lg:w-[300px] md:w-[300px] md:h-[60px] 2xl:w-[580px] 2xl:left-[100px] 2xl:my-[12px]">
                                    <img src="/assets/images/profileCompany.svg" alt="" />
                                </div>
                                <div
                                    className=" absolute right-[500px] top-[210px]">
                                    {isCompanyAdmin ? (<EditCompany
                                        companyId={getCompany?.payload?.companyId} />) : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                    <ClientCompany
                        isCompanyAdmin={isCompanyAdmin}
                        isProjectManager={isProjectManager}
                        currentUserId={currentUserId}
                        application={dataApp}
                        paramsCompany={params}
                        companyData={getCompany?.payload}
                        members={getMember?.payload}
                        projectData={response.payload}
                    />
                </div>
        </div>

    );
}
