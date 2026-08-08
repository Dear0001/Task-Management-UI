import "../globals.css";
import AppShell from "@/components/AppShell";

export const metadata = {
  title: "BugZapper-Company",
  description: "Provided by KSHRD.",
};

export default function Layout({ children }) {
  return <AppShell>{children}</AppShell>;
}