import Link from "next/link";
import { Inter, Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

/**
 * <NotFound
 *   title="404 Not Found"
 *   message="Your visited page not found. You may go home page."
 *   homeHref="/"
 * />
 */
export default function NotFound({
    title = "404 Not Found",
    message = "Your visited page not found. You may go home page.",
    buttonText = "Back to home page",
    homeHref = "/",
}) {
    return (
        <section
            className={`${poppins.className} mt-20 mb-[140px] mx-auto w-full max-w-[1170px] bg-white px-4 pb-32 pt-[35px] text-black xl:px-0`}
        >
            <div className="container">
                {/* Breadcrumb */}
                <nav
                    aria-label="Breadcrumb"
                    className="flex items-center gap-3 text-sm leading-[21px]"
                >
                    <Link href="/" className="text-black/50 transition-colors hover:text-black">
                        Home
                    </Link>
                    <span className="text-black/50">/</span>
                    <span className="text-black">404 Error</span>
                </nav>

                <div className="mt-[142px] flex flex-col items-center text-center">
                    <h1
                        className={`${inter.className} text-[48px] font-medium leading-[56px] tracking-[0.03em] sm:text-[80px] sm:leading-[88px] lg:text-[110px] lg:leading-[115px]`}
                    >
                        {title}
                    </h1>

                    <p className="mt-10 text-base leading-6">{message}</p>

                    {/* In the design the button sits ~22px left of centre; remove the
            lg:-translate-x-[22px] class to centre it exactly. */}
                    <Link
                        href={homeHref}
                        className="mt-20 flex h-14 items-center justify-center rounded bg-[#DB4444] px-12 text-base font-medium leading-6 text-[#FAFAFA] transition-colors hover:bg-[#E07575] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444] lg:-translate-x-[22px]"
                    >
                        {buttonText}
                    </Link>
                </div>
            </div>
        </section>
    );
}