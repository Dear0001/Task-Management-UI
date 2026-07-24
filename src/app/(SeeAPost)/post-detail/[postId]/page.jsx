import {
  getAllTopCompany,
  getLatestRecruitmentPost,
} from "@/service/newfeed.service";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import TopRecruitmentSmallCard from "@/components/TopRecruitmentSmallCard";
import TopCompanySmallCard from "@/components/TopCompanySmallCard";
import { revalidateTag } from "next/cache";
import Link from "next/link";
import CardRecruitmentPost from "@/components/CardRecruitmentPost";
import { getAPostById } from "@/service/postDetail.Service";
import EmptyState from "@/components/ui/EmptyState";

const PostDetail = async ({ params }) => {
  const topCompany = await getAllTopCompany();
  const latesPost = await getLatestRecruitmentPost();
  revalidateTag("topCompany");
  revalidateTag("latestRecruitment");

  const session = await getServerSession(authOptions);
  const getAPost = await getAPostById(params?.postId);
  const user = session?.user?.payload?.lastName ?? "there";
  const lineClamp = true;

  const companies = Array.isArray(topCompany?.payload) ? topCompany.payload : [];
  const latest = Array.isArray(latesPost?.payload) ? latesPost.payload : [];

  const currenTime = new Date().getHours();
  let greeting;

  if (currenTime >= 5 && currenTime < 12) {
    greeting = "Good Morning";
  } else if (currenTime >= 12 && currenTime < 18) {
    greeting = "Good Afternoon";
  } else if (currenTime >= 18 && currenTime < 22) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }

  return (
    <main>
      <div className="mr-0 flex flex-col justify-between xl:mr-[98px] xl:flex-row">
        <div className="w-full px-4 py-4 sm:px-8 xl:w-[67%] xl:px-[150px]">
          <div className="sticky top-11 z-10 bg-white">
            <h1 className="py-6 text-xl font-semibold text-primary sm:text-header xl:py-[29px]">
              {greeting},{" "}
              <span className="gradient-text">{user}!</span>
            </h1>
            <div className="mb-6 grid w-full grid-cols-3 gap-0 text-sm text-paragraph16_medium sm:mb-8 sm:text-base">
              <div>
                <Link href={"/newfeed"}>
                  <div className="w-full cursor-pointer py-3 text-center hover:bg-gray-100 sm:py-[13px]">
                    All Posts
                  </div>
                </Link>
              </div>

              <div className="w-full cursor-pointer py-3 text-center hover:bg-gray-100 sm:py-[13px]">
                Bug Hunting
              </div>
              <div className="w-full cursor-pointer py-3 text-center hover:bg-gray-100 sm:py-[13px]">
                Recruitment
              </div>
            </div>
          </div>
          <div className="px-1">
            <div className="pb-8 sm:pb-[30px]">
              <CardRecruitmentPost prop={getAPost?.payload} detail={lineClamp} />
            </div>
          </div>
        </div>
        <aside className="hidden w-full shrink-0 xl:block xl:w-[33%]">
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

export default PostDetail;
