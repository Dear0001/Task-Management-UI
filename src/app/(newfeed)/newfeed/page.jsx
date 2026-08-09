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
  const companies = Array.isArray(topCompany?.payload)
    ? topCompany.payload
    : [];
  const latest = Array.isArray(latesPost?.payload) ? latesPost.payload : [];

  return (
    <main className="h-[calc(100vh-4rem)] min-h-screen bg-slate-50 px-4 py-4 sm:px-6 lg:px-10 xl:px-14">
      <div className="mx-auto grid h-full w-full max-w-[1280px] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)]">
        <section className="flex min-h-0 flex-col gap-6 overflow-hidden">
          <div className="flex-1 min-h-0 overflow-hidden rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm xl:max-w-[1180px]">
            <div className="h-full min-h-0 overflow-auto pr-0 no-scrollbar">
              <PostTapComponent
                Allpost={allPostData}
                dataRecruit={recruitData}
                dataPhase={phaseData}
                users={user}
              />
            </div>
          </div>
        </section>

        <aside className="hidden h-full lg:flex lg:flex-col lg:items-end lg:gap-6">
          <div className="sticky top-24 w-full max-w-[420px] rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Top company
            </h2>
            <div className="mt-5 space-y-3">
              {companies.length === 0 ? (
                <EmptyState
                  compact
                  title="No companies yet"
                  description="Rankings will appear when available."
                />
              ) : (
                companies.map((companyData) => (
                  <TopCompanySmallCard
                    key={companyData.companyId}
                    dataProp={companyData}
                  />
                ))
              )}
            </div>
          </div>

          <div className="sticky top-[calc(6rem+18rem)] w-full max-w-[420px] rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Recruitment posts
            </h2>
            <div className="mt-5 space-y-3">
              {latest.length === 0 ? (
                <EmptyState
                  compact
                  title="No recent posts"
                  description="Latest recruitment posts will show here."
                />
              ) : (
                latest.map((data) => (
                  <TopRecruitmentSmallCard
                    key={data.postRecruitmentId}
                    dataProp={data}
                  />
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
