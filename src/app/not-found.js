import Link from "next/link";
import { Inter, Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

export default function NotFound({
  title = "404 Not Found",
  message = "Your visited page not found. You may go home page.",
  buttonText = "Back to home page",
  homeHref = "/",
}) {
  return (
    <section
      className={`${poppins.className} bg-white pb-20 pt-8 text-black sm:pt-12 lg:pb-32 lg:pt-20`}
    >
      <div className="container">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-3 text-sm leading-[21px]"
        >
          <Link
            href="/"
            className="text-black/50 transition-colors hover:text-black"
          >
            Home
          </Link>
          <span className="text-black/50">/</span>
          <span className="text-black">404 Error</span>
        </nav>

        <div className="mt-16 flex flex-col items-center text-center sm:mt-24 lg:mt-[120px]">
          <h1
            className={`${inter.className} text-4xl font-medium leading-tight tracking-[0.03em] sm:text-7xl lg:text-[110px] lg:leading-[115px]`}
          >
            {title}
          </h1>

          <p className="mt-6 text-sm leading-6 sm:mt-10 sm:text-base">
            {message}
          </p>

          <Link
            href={homeHref}
            className="mt-10 flex h-12 items-center justify-center rounded bg-[#DB4444] px-8 text-sm font-medium leading-6 text-[#FAFAFA] transition-colors hover:bg-[#E07575] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444] sm:mt-16 sm:h-14 sm:px-12 sm:text-base"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
}
