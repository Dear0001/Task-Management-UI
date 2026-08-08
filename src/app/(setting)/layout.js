import "../globals.css";
import AppShell from "@/components/AppShell";
import { Suspense } from "react";
import Loading from "../loading";

export const metadata = {
  title: "BugZapper",
  description: "Provided by KSHRD.",
};

export default function Layout({ children }) {
  return (
    <AppShell>
      <Suspense fallback={<Loading />}>{children}</Suspense>
    </AppShell>
  );
}