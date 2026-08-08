export default function PageContainer({ children, className = "" }) {
  return (
    <div
      className={`w-full max-w-[1320px] mx-auto my-6 sm:my-8 lg:my-12 2xl:my-24
                px-4 sm:px-6 lg:px-10 py-6 sm:py-8
                bg-white border border-primary border-opacity-40 rounded-radius shadow-md ${className}`}
    >
      {children}
    </div>
  );
}