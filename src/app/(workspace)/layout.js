import { Poppins } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal"],
});

export const metadata = {
  title: "BugZapper",
  description: "Provided by KSHRD.",
};

/** Authenticated workspace routes must not be statically prerendered at build time (no session → 401). */
export const dynamic = "force-dynamic";

export default function RootLayout({ children }) {
  return (
    <div lang="en">
      <div className={poppins.className}>
        <div className="flex w-full h-screen font-poppins">
          <div className="fixed z-50 top-0 ">
            <Sidebar />
          </div>    
          <div className="flex-col w-full h-full">
            <div className="fixed z-40 top-0 right-0 w-full h-fit">
              <Navbar/>
            </div>
            <div className="w-full pl-20 lg:pl-64 pt-16">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
