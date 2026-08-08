"use client";
import OneSignal from "react-onesignal";
import CardRecruitmentPost from "@/components/CardRecruitmentPost";
import React, { Suspense, useEffect, useMemo, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import EmptyState from "@/components/ui/EmptyState";
import InlineLoader from "@/components/ui/InlineLoader";

/** Unique key per post so recruitment/phase items from different fetches don't collide or get lost. */
function postKey(item) {
  if (item?.postRecruitmentId != null) return `recruitment-${item.postRecruitmentId}`;
  if (item?.phaseId != null) return `phase-${item.phaseId}`;
  return JSON.stringify(item);
}

const PostTapComponent = ({ Allpost, dataRecruit, dataPhase, users }) => {
  const [dataAllpost, setDataAllpost] = useState(Allpost);
  /** Server-driven feed is not paginated in this view — avoid fake “load more” loops. */
  const [hasMore, setHasMore] = useState(false);

  const [toggleState, setToggleState] = useState("allpost");
  const [scrollPositions, setScrollPositions] = useState({
    allpost: 0,
    bughunting: 0,
    recruitment: 0,
  });

  useEffect(() => {
    setDataAllpost(Allpost);
  }, [Allpost]);

  const toggleTab = (index) => {
    setScrollPositions((prev) => ({ ...prev, [toggleState]: window.scrollY }));
    if (index === toggleState) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setToggleState(index);
    }
  };

  // OneSignal
  useEffect(() => {
    OneSignal.init({
      appId: "ad47edc0-c76a-4626-8922-ce8bace5df4f",
      allowLocalhostAsSecureOrigin: true,
    }).then(() => {
      OneSignal.Slidedown.promptPush({ force: true });
      OneSignal.User.addAlias("external_id", "u1");
    });
  }, []);

  useEffect(() => {
    window.scrollTo(0, scrollPositions[toggleState]);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- restore per-tab scroll only when tab changes
  }, [toggleState]);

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

  const phaseList = Array.isArray(dataPhase?.payload) ? dataPhase.payload : [];
  const recruitList = Array.isArray(dataRecruit?.payload)
    ? dataRecruit.payload
    : [];

  /**
   * The backend's merged "newsfeed" endpoint (`dataAllpost`) can under-return one
   * post type relative to the dedicated recruitment/phase endpoints (different
   * limits per source). Union with the same data already backing the other two
   * tabs so "All Posts" can never show fewer recruitment/bug-hunting items than
   * those tabs do.
   */
  const allPostsList = useMemo(() => {
    const fromFeed = Array.isArray(dataAllpost?.payload) ? dataAllpost.payload : [];
    const merged = new Map();
    [...fromFeed, ...recruitList, ...phaseList].forEach((item) => {
      merged.set(postKey(item), item);
    });
    return Array.from(merged.values()).sort(
      (a, b) => new Date(b?.createdAt ?? 0) - new Date(a?.createdAt ?? 0)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps -- recruitList/phaseList are derived fresh each render from stable payload arrays
  }, [dataAllpost, dataRecruit, dataPhase]);

  const fetchMoreData = () => {
    setHasMore(false);
  };

  const tabBar = (
    <div className="sticky top-0 z-10 bg-white transition-shadow duration-200">
      <h1 className="w-full py-4 px-3 text-[16px] font-semibold text-primary sm:text-[18px] xl:py-[29px] xl:px-0 xl:text-header">
        {greeting},{" "}
        <span className="gradient-text">{users ?? "there"}!</span>
      </h1>
      <div className="mb-6 grid w-full grid-cols-1 gap-3 border-b border-gray-100 sm:grid-cols-[1fr_1.2fr_1fr] sm:mb-8 sm:gap-0">
        <button
          type="button"
          className={`w-full cursor-pointer rounded-2xl border border-transparent border-b-4 bg-transparent py-3 text-center text-sm transition-all hover:bg-gray-50 sm:py-[13px] sm:text-base ${toggleState === "allpost" ? "border-b-red-500 text-red-600 font-semibold" : "text-black"}`}
          onClick={() => toggleTab("allpost")}
        >
          All Posts
        </button>
        <button
          type="button"
          className={`w-full cursor-pointer rounded-2xl border border-transparent border-b-4 bg-transparent py-3 text-center text-sm transition-all hover:bg-gray-50 sm:py-[13px] sm:text-base ${toggleState === "bughunting" ? "border-b-red-500 text-red-600 font-semibold" : "text-black"}`}
          onClick={() => toggleTab("bughunting")}
        >
          Bug Hunting
        </button>
        <button
          type="button"
          className={`w-full cursor-pointer rounded-2xl border border-transparent border-b-4 bg-transparent py-3 text-center text-sm transition-all hover:bg-gray-50 sm:py-[13px] sm:text-base ${toggleState === "recruitment" ? "border-b-red-500 text-red-600 font-semibold" : "text-black"}`}
          onClick={() => toggleTab("recruitment")}
        >
          Recruitment
        </button>
      </div>
    </div>
  );

  const cardFallback = (
    <div className="w-full max-w-full rounded-lg bg-white p-4 shadow sm:max-w-[400px]">
      <div className="flex animate-pulse space-x-4">
        <div className="h-12 w-12 shrink-0 rounded-full bg-gray-200" />
        <div className="flex-1 space-y-3 py-1">
          <div className="h-4 w-3/4 rounded bg-gray-200" />
          <div className="h-4 rounded bg-gray-200" />
          <div className="h-4 w-5/6 rounded bg-gray-200" />
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {tabBar}
      {toggleState === "allpost" && (
        <div className="px-1 sm:px-0">
          {allPostsList.length === 0 ? (
            <EmptyState
              title="No posts yet"
              description="When new posts are published, they will show up here."
            />
          ) : (
            <InfiniteScroll
              dataLength={allPostsList.length}
              next={fetchMoreData}
              hasMore={hasMore}
              endMessage={
                <p className="py-4 text-center text-sm text-gray-500">
                  You&apos;re all caught up.
                </p>
              }
              loader={<InlineLoader />}
            >
              {allPostsList.map((data) => (
                <div key={postKey(data)} className="pb-6 sm:pb-8">
                  <Suspense fallback={cardFallback}>
                    <CardRecruitmentPost prop={data} />
                  </Suspense>
                </div>
              ))}
            </InfiniteScroll>
          )}
        </div>
      )}
      {toggleState === "bughunting" && (
        <div className="px-1 sm:px-0">
          {phaseList.length === 0 ? (
            <EmptyState
              title="No bug hunting posts"
              description="There are no public phase posts to show right now."
            />
          ) : (
            <InfiniteScroll
              dataLength={phaseList.length}
              next={fetchMoreData}
              hasMore={hasMore}
              endMessage={
                <p className="py-4 text-center text-sm text-gray-500">
                  You&apos;re all caught up.
                </p>
              }
              loader={<InlineLoader />}
            >
              {phaseList.map((data) => (
                <div key={data?.id} className="pb-6 sm:pb-8">
                  <CardRecruitmentPost prop={data} />
                </div>
              ))}
            </InfiniteScroll>
          )}
        </div>
      )}
      {toggleState === "recruitment" && (
        <div className="px-1 sm:px-0">
          {recruitList.length === 0 ? (
            <EmptyState
              title="No recruitment posts"
              description="Recruitment listings will appear here when available."
            />
          ) : (
            <InfiniteScroll
              dataLength={recruitList.length}
              next={fetchMoreData}
              hasMore={hasMore}
              endMessage={
                <p className="py-4 text-center text-sm text-gray-500">
                  You&apos;re all caught up.
                </p>
              }
              loader={<InlineLoader />}
            >
              {recruitList.map((data) => (
                <div key={data.id} className="pb-6 sm:pb-8">
                  <CardRecruitmentPost prop={data} />
                </div>
              ))}
            </InfiniteScroll>
          )}
        </div>
      )}
    </div>
  );
};

export default PostTapComponent;
