// "use client";

// import { useRef, useState } from "react";
// import { Inter, Poppins } from "next/font/google";
// import SectionHeading from "../components/SectionHeading";

// const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });
// const inter = Inter({ subsets: ["latin"], weight: ["500", "600", "700"] });

// const iconProps = {
//   viewBox: "0 0 56 56",
//   fill: "none",
//   stroke: "currentColor",
//   strokeWidth: 2,
//   strokeLinecap: "round",
//   strokeLinejoin: "round",
//   "aria-hidden": true,
//   className: "h-14 w-14",
// };

// const PhoneIcon = () => (
//   <svg {...iconProps}>
//     <rect x="13" y="5" width="30" height="46" rx="3" />
//     <path d="M23 9h10" />
//     <circle cx="28" cy="46" r="0.8" fill="currentColor" />
//   </svg>
// );

// const ComputerIcon = () => (
//   <svg {...iconProps}>
//     <rect x="6" y="9" width="44" height="32" rx="2" />
//     <path d="M6 34h44" />
//     <path d="M28 41v6" />
//     <path d="M19 47h18" />
//   </svg>
// );

// const SmartWatchIcon = () => (
//   <svg {...iconProps}>
//     <rect x="16" y="12" width="24" height="32" rx="6" />
//     <rect x="21" y="5" width="14" height="7" rx="1" />
//     <rect x="21" y="44" width="14" height="7" rx="1" />
//     <path d="M24 30v-4M28 33v-10M32 30v-4" />
//   </svg>
// );

// const CameraIcon = () => (
//   <svg {...iconProps}>
//     <path d="M6 22a5 5 0 0 1 5-5h6l3-6h16l3 6h6a5 5 0 0 1 5 5v21a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5V22Z" />
//     <circle cx="28" cy="32" r="7.5" />
//     <circle cx="41" cy="24" r="0.8" fill="currentColor" />
//   </svg>
// );

// const HeadphonesIcon = () => (
//   <svg {...iconProps}>
//     <path d="M10 36v-6a18 18 0 0 1 36 0v6" />
//     <rect x="10" y="32" width="8" height="17" rx="4" />
//     <rect x="38" y="32" width="8" height="17" rx="4" />
//   </svg>
// );

// const GamingIcon = () => (
//   <svg {...iconProps}>
//     <rect x="5" y="14" width="46" height="28" rx="5" />
//     <path d="M14 28h10M19 23v10" />
//     <circle cx="37" cy="24" r="1" fill="currentColor" />
//     <circle cx="42" cy="29" r="1" fill="currentColor" />
//   </svg>
// );

// const categories = [
//   { id: 1, name: "Phones", Icon: PhoneIcon },
//   { id: 2, name: "Computers", Icon: ComputerIcon },
//   { id: 3, name: "SmartWatch", Icon: SmartWatchIcon },
//   { id: 4, name: "Camera", Icon: CameraIcon },
//   { id: 5, name: "HeadPhones", Icon: HeadphonesIcon },
//   { id: 6, name: "Gaming", Icon: GamingIcon },
// ];

// function ArrowButton({ direction, onClick }) {
//   const isLeft = direction === "left";
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       aria-label={isLeft ? "Previous" : "Next"}
//       className="flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full bg-[#F5F5F5] transition hover:bg-black hover:text-white"
//     >
//       <svg
//         viewBox="0 0 24 24"
//         className="h-6 w-6"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="1.5"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         aria-hidden="true"
//       >
//         {isLeft ? (
//           <>
//             <path d="M19 12H5" />
//             <path d="M12 19l-7-7 7-7" />
//           </>
//         ) : (
//           <>
//             <path d="M5 12h14" />
//             <path d="M12 5l7 7-7 7" />
//           </>
//         )}
//       </svg>
//     </button>
//   );
// }

// export default function Category() {
//   const [active, setActive] = useState("");
//   const trackRef = useRef(null);

//   const scroll = (dir) =>
//     trackRef.current?.scrollBy({ left: dir * 200, behavior: "smooth" });

//   return (
//     <section
//       className={`${poppins.className} pt-20 pb-[70px] mx-auto w-full max-w-[1170px] border-b-black/30 border-b bg-white text-black`}
//     >
//       <div className="container">
//         {/* Label */}
//         <SectionHeading Heading={"Categories"} />

//         {/* Title + arrows */}
//         <div className="mt-5 flex items-center justify-between">
//           <h2
//             className={`${inter.className} text-4xl font-semibold leading-[48px] tracking-[0.04em]`}
//           >
//             Browse By Category
//           </h2>
//           <div className="flex gap-2">
//             <ArrowButton direction="left" onClick={() => scroll(-1)} />
//             <ArrowButton direction="right" onClick={() => scroll(1)} />
//           </div>
//         </div>

//         {/* Category cards */}
//         <div
//           ref={trackRef}
//           className="mt-[60px] flex gap-[30px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
//         >
//           {categories.map(({ id, name, Icon }) => {
//             const isActive = active === name;
//             return (
//               <button
//                 key={id}
//                 type="button"
//                 href="category"
//                 onClick={() => setActive(name)}
//                 aria-pressed={isActive}
//                 className={`flex h-[145px] w-[170px] cursor-pointer shrink-0 flex-col items-center justify-center gap-4 rounded border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444] ${
//                   isActive
//                     ? "border-[#DB4444] bg-[#DB4444] text-[#FAFAFA]"
//                     : "border-black/30 bg-transparent text-black hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-[#FAFAFA]"
//                 }`}
//               >
//                 <Icon />
//                 <span className="text-base leading-6">{name}</span>
//               </button>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }
