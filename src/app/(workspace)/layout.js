import "../globals.css";
import AppShell from "@/components/AppShell";

export const metadata = {
  title: "BugZapper",
  description: "Provided by KSHRD.",
};

/** Authenticated workspace routes must not be statically prerendered at build time (no session → 401). */
export const dynamic = "force-dynamic";

export default function Layout({ children }) {
  return <AppShell>{children}</AppShell>;
}