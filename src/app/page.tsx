// import Navbar from "@/components/nav/Navbar";
// import Tabs from "@/components/nav/Tabs";
// import TokenTable from "@/components/token-table/TokenTable";

// export default function Page() {
//   return (
//     <main className="min-h-screen bg-[#0A0B0C] text-white">
//       <Navbar />
//       <Tabs active="Trending" />

//       <div className="px-6 pt-6">
//         <TokenTable />
//       </div>
//     </main>
//   );
// }
import Animated from "@/components/Animated";
import TokenTable from "@/components/token-table/TokenTable";

export default function Page() {
  return (
    <Animated>
      <TokenTable />
    </Animated>
  );
}
