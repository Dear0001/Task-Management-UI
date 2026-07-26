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

export default function RootLayout({ children }) {
  return (
    <div lang="en">
      <div className={poppins.className}>
        <div className="flex w-full h-screen font-poppins">
          <div className="fixed top-0 z-50 ">
            <Sidebar />
          </div>    
          <div className="flex-col w-full h-full">
            <div className="fixed top-0 right-0 z-40 w-full h-fit">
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
