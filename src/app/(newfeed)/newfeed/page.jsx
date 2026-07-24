import {
  GetAllPost,
  GetAllPulicPhase,
  GetAllRecruitment,
  getAllTopCompany,
  getLatestRecruitmentPost,
} from "@/service/newfeed.service";
import PostTapComponent from "@/components/PostTapComponent";
import TopRecruitmentSmallCard from "@/components/TopRecruitmentSmallCard";
import TopCompanySmallCard from "@/components/TopCompanySmallCard";
import { revalidateTag } from "next/cache";
import { User } from "@/action/User";
import EmptyState from "@/components/ui/EmptyState";

const Newfeed = async () => {
  const allPostData = await GetAllPost();
  const recruitData = await GetAllRecruitment();
  const phaseData = await GetAllPulicPhase();
  const topCompany = await getAllTopCompany();
  const latesPost = await getLatestRecruitmentPost();
  revalidateTag("topCompany");
  revalidateTag("latestRecruitment");

  const session = await User();
  const user = session?.payload?.lastName;
  const companies = Array.isArray(topCompany?.payload) ? topCompany.payload : [];
  const latest = Array.isArray(latesPost?.payload) ? latesPost.payload : [];

  return (
    <main>
      <div className="mr-0 flex flex-col justify-between xl:mr-[98px] xl:flex-row">
        <div className="w-full px-4 pl-4 sm:pl-8 sm:pr-6 xl:w-[67%] xl:px-[150px]">
          <PostTapComponent
            Allpost={allPostData}
            dataRecruit={recruitData}
            dataPhase={phaseData}
            users={user}
          />
        </div>
        <aside className="hidden w-0 shrink-0 xl:block xl:w-[33%]">
          <div className="fixed mt-[30px] max-h-[calc(100vh-2rem)] overflow-y-auto pr-2">
            <div className="mt-[13px] rounded-[10px] border-black bg-white px-[30px] py-[25px] shadow-md">
              <h2 className="border-b-2 border-primary pb-5 text-sub_header_medium text-primary">
                Top Company
              </h2>
              {companies.length === 0 ? (
                <EmptyState
                  compact
                  title="No companies yet"
                  description="Rankings will appear when available."
                />
              ) : (
                companies.map((companyData) => (
                  <div key={companyData.companyId} className="py-1">
                    <TopCompanySmallCard dataProp={companyData} />
                  </div>
                ))
              )}
            </div>
            <div className="mt-[13px] rounded-[10px] bg-white px-[30px] py-[25px] shadow-md">
              <h2 className="border-b-2 border-primary pb-5 text-sub_header_medium text-primary">
                Recruitment post
              </h2>
              {latest.length === 0 ? (
                <EmptyState
                  compact
                  title="No recent posts"
                  description="Latest recruitment posts will show here."
                />
              ) : (
                latest.map((data) => (
                  <div key={data.postRecruitmentId} className="py-1">
                    <TopRecruitmentSmallCard dataProp={data} />
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Newfeed;
