"use client";
const tabs = ["Top", "Trending", "Surge", "DEX Screener", "Pump Live"];

export default function Tabs({ active = "Trending" }) {
  return (
    <div className="flex gap-5 bg-[#0E0F11] px-6 pt-4 text-sm text-gray-400">
      {tabs.map((t) => (
        <button
          key={t}
          className={`pb-2 border-b-2 ${
            active === t ? "border-blue-500 text-white" : "border-transparent hover:text-white"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
