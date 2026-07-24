import { Poppins } from "next/font/google";
import "../globals.css";
import { getServerSession } from "next-auth";
import Provider from "@/app/api/auth/ClientProvider";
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
    <div>
      {/* <Provider session={session}> */}
      {children}
      {/* </Provider> */}
    </div>
  );
}
