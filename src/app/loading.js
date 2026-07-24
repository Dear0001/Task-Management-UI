import PageLoader from "@/components/ui/PageLoader";

export default function Loading() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white">
      <PageLoader minHeight="min-h-0" label="Loading…" />
    </div>
  );
}
