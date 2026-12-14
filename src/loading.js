import Image from "next/image";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center bg-white px-4 text-center text-black">
      <Image
        src="/loadingimage.gif"
        alt="loading animation"
        width={120}
        height={120}
        className="h-24 w-24 object-contain sm:h-32 sm:w-32"
      />
      <p className="mt-3 text-base font-medium">Loading...</p>
    </div>
  );
}
