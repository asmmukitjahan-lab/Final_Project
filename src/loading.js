import Image from "next/image";

export default function Loading() {
  // Define the Loading UI here
  return <div className="flex items-center justify-center h-screen bg-black">
    <p>
        Loading...
        <Image src="/loadingimage.gif" alt="loading animation" width={200} height={200} />
    </p>
  </div>
}