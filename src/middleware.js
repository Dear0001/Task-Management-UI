import { NextResponse } from "next/server";
import { getSessionCookieValue } from "@/app/api/auth/nextAuthSecret";

export default function middleware(request) {
  const token = getSessionCookieValue(request);
  const path = request.nextUrl.pathname;

  if (!token && path !== "/auth/login") {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  if (token && (path === "/auth/login" || path === "/")) {
    return NextResponse.redirect(new URL("/newfeed", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/newfeed",
    "/company",
    "/company/:path*",
    "/dashboard",
    "/history",
    "/postdetail",
    "/setting",
    "/userprofile",
    "/application",
    "/report",
    "/task",
    "/auth/login",
  ],
};

// export { default } from "next-auth/middleware";

// export const config = { matcher: ["/","/newfeed","/company","/company/companyId","/dashboard","/history","/postdetail","/setting","/userprofile","/application","/report","/task"] };