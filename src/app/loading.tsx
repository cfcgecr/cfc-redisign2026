export default function Loading() {
  return (
    <div
      role="status"
      className="min-h-[60vh] w-full flex flex-col items-center justify-center gap-3 px-4"
    >
      <div className="w-10 h-10 rounded-full border-4 border-blue-100 border-t-[#1D63ED] animate-spin" />
      <p className="text-sm font-semibold text-slate-500">Loading page...</p>
    </div>
  );
}
