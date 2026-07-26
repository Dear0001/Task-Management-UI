import { Poppins } from "next/font/google";
import { getServerSession } from "next-auth";
import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { ToastContainer } from "react-toastify";
import Provider from "@/app/api/auth/ClientProvider";
import StoreProvider from "@/store/StoreProvider";
import SessionWatcher from "@/components/SessionWatcher";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal"],
});

export const metadata = {
  title: "BugZapper",
  description: "Provided by KSHRD.",
};

export default async function RootLayout({ children }) {
  const session = await getServerSession(authOptions);
  return (
    <html lang="en">
      <body className={poppins.className}>
        <Provider session={session}>
          <StoreProvider>
            <SessionWatcher />
            {children}
          </StoreProvider>
        </Provider>
        <ToastContainer position="top-center" autoClose={3000} />
      </body>
    </html>
  );
}
