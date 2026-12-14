export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-white px-4 text-center text-black">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-black/15 border-t-[#DB4444]" />
        <p className="text-base font-medium sm:text-lg">Loading blog...</p>
      </div>
    </div>
  );
}
