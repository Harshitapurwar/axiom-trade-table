"use client";
import { useState } from "react";
import { tiers, user } from "./dummy";
import TierBar from "./TierBar";
import Leaderboard from "./Leaderboard";

export default function RewardsPageContent() {
  const [copied, setCopied] = useState(false);
  const link = `https://axiom.trade/ref/${user.referralCode}`;

  const doCopy = () => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="px-8 pb-16 space-y-8">
      {/* REFERRAL HEADER */}
      <div className="bg-[#141517] rounded-xl border border-[#232427] p-6 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-semibold mb-1">1X Rewards</h1>
          <p className="text-sm text-gray-300">30% Referral Rate 👥 0 Friends</p>
        </div>

        <button
          onClick={doCopy}
          className="bg-blue-600 hover:bg-blue-700 transition px-4 py-2 rounded-lg font-medium"
        >
          {copied ? "Copied!" : "Share Referral"}
        </button>
      </div>

      {/* PROGRESS SECTION */}
      <div className="bg-[#141517] rounded-xl border border-[#232427] p-6">
        <h2 className="font-semibold text-lg mb-3">Next Level: {user.nextTier}</h2>
        <TierBar progress={user.progress} />
      </div>

      {/* CLAIM */}
      <div className="bg-[#141517] rounded-xl border border-[#232427] p-6 flex justify-between items-center">
        <p className="text-lg font-medium">Claimable Rewards</p>
        <button className="bg-green-500 hover:bg-green-600 px-5 py-2 font-semibold rounded-lg">
          Claim 0 🪙
        </button>
      </div>

      {/* LEADERBOARD */}
      <Leaderboard />
    </div>
  );
}
