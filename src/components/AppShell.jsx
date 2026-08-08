import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 font-poppins">
      <Sidebar />
      <div className="min-h-screen lg:pl-64">
        <Navbar />
        <main className="pt-16 px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 pb-8">
          {children}
        </main>
      </div>
    </div>
  );
}