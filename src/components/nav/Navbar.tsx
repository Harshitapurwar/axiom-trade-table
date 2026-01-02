// "use client";
// import Link from "next/link";
// import { usePathname } from "next/navigation";

// const tabs = [
//   { label: "Discover", href: "/" },
//   { label: "Pulse", href: "/pulse" },
//   { label: "Trackers", href: "/trackers" },
//   { label: "Perpetuals", href: "/perpetuals" },
//   { label: "Portfolio", href: "/portfolio" },
//   { label: "Rewards", href: "/rewards" },
// ];

// export default function Navbar() {
//   const pathname = usePathname();

//   return (
//     <header className="fixed top-0 left-0 w-full bg-[#0F1012]/95 backdrop-blur border-b border-[#1C1D20] z-50">
//       <nav className="flex items-center justify-between px-6 py-3">
//         {/* Logo */}
//         <div className="font-bold text-lg tracking-wide">▲ Axiom</div>

//         {/* Tabs */}
//         <div className="flex gap-6 text-sm">
//           {tabs.map((tab) => (
//             <Link
//               key={tab.href}
//               href={tab.href}
//               className={`px-2 py-1 rounded-md transition ${
//                 pathname === tab.href
//                   ? "text-blue-400 border-b-2 border-blue-500"
//                   : "text-gray-400 hover:text-white hover:bg-[#1A1B1F]"
//               }`}
//             >
//               {tab.label}
//             </Link>
//           ))}
//         </div>

//         {/* Actions */}
//         <div className="flex items-center gap-3">
//           <button className="bg-[#2A85FF] hover:bg-[#1668D8] px-4 py-1 rounded-lg font-semibold">
//             Deposit
//           </button>
//           <div className="w-8 h-8 rounded-full bg-yellow-500"></div>
//         </div>
//       </nav>
//     </header>
//   );
// }
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const menu = [
  { label: "Discover", href: "/" },
  { label: "Pulse", href: "/pulse" },
  { label: "Trackers", href: "/trackers" },
  { label: "Perpetuals", href: "/perpetuals" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Rewards", href: "/rewards" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0F1012]/90 backdrop-blur border-b border-[#1A1B1D]">
      <nav className="flex items-center justify-between px-6 py-3">
        <span className="font-bold tracking-wide text-[18px]">▲ AxiClone</span>

        <div className="flex gap-6 text-sm">
          {menu.map((m) => {
            const active = pathname === m.href;
            return (
              <Link key={m.href} href={m.href} className="relative">
                <span
                  className={`px-2 py-1 rounded transition ${
                    active
                      ? "text-blue-400"
                      : "text-gray-400 hover:text-white hover:bg-[#1B1C20]"
                  }`}
                >
                  {m.label}
                </span>
                {active && (
                  <motion.div
                    layoutId="active"
                    className="absolute left-0 right-0 h-[2px] bg-blue-500 bottom-[-3px]"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <button className="bg-[#2A85FF] hover:bg-[#1668D8] transition px-4 py-1 rounded-lg font-semibold">
          Deposit
        </button>
      </nav>
    </header>
  );
}
