import { Poppins } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { Suspense } from "react";
import Loading from "../loading";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal"],
});

export const metadata = {
  title: "BugZapper",
  description: "Provided by KSHRD.",
};

export default function RootLayout({ children }) {
  return (
    // <html lang="en">
    <div className={poppins.className}>
      <div className="flex w-full h-screen font-poppins">
        <div className="fixed z-50 top-0 ">
          <Sidebar />
        </div>
        <div className="flex-col w-full h-full">
          <div className="fixed z-40 top-0 right-0 w-full h-fit">
            <Navbar />
          </div>
          <div className="w-full pl-[256px] pt-[64px]">
            <Suspense fallback={<Loading />}>{children}</Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
