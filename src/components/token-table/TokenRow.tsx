"use client";
import Image from "next/image";
import { Token } from "@/types/token";
import MiniSparkline from "./MiniSparkline";
import { motion } from "framer-motion";

interface Props {
  token: Token;
}

export default function TokenRow({ token }: Props) {
  return (
    <motion.tr
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="group hover:bg-[#1A1C20] transition-colors duration-200 cursor-pointer"
    >
      {/* Pair Info */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10">
            <Image
              src={token.logo}
              alt={token.name}
              fill
              className="rounded-md object-cover shadow-sm"
            />
          </div>
          <div>
            <p className="font-medium text-white text-sm leading-tight flex items-center gap-2">
              {token.name}
            </p>
            <p className="text-xs text-gray-500">{token.age}</p>
          </div>
        </div>
      </td>

      {/* Info */}
      <td className="px-4 py-3">
        <div className="text-xs text-gray-400 flex gap-3">
          👤 {token.holders}
          <span className="opacity-60">info</span>
        </div>
      </td>

      {/* Chart */}
      <td className="px-4 py-3">
        <MiniSparkline data={token.sparkline} />
      </td>

      {/* Market Cap */}
      <td className="px-4 py-3 font-medium text-white">
        ${token.marketCap.toLocaleString()}
      </td>

      {/* Liquidity */}
      <td className="px-4 py-3 text-gray-300">
        ${token.liquidity.toLocaleString()}
      </td>

      {/* Volume */}
      <td className="px-4 py-3 text-gray-300">
        ${token.volume.toLocaleString()}
      </td>

      {/* TXNS */}
      <td className="px-4 py-3">
        <div className="text-xs flex flex-col font-medium">
          <span className="text-green-400">{token.buys}</span>
          <span className="text-red-400">{token.sells}</span>
        </div>
      </td>

      {/* Change */}
      <td className="px-4 py-3">
        <span
          className={`px-2 py-[2px] rounded-md text-xs font-semibold ${
            token.change >= 0
              ? "text-green-400 bg-green-800/20"
              : "text-red-400 bg-red-800/20"
          }`}
        >
          {token.change > 0 ? "+" : ""}
          {token.change}%
        </span>
      </td>

      {/* Status */}
      <td className="px-4 py-3">
        <span
          className={`px-2 py-[2px] text-xs rounded-md ${
            token.status === "Paid"
              ? "text-green-300 bg-green-900/30"
              : "text-red-300 bg-red-900/30"
          }`}
        >
          {token.status}
        </span>
      </td>

      {/* Buy Button */}
      <td className="px-4 py-3 text-right">
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-[6px] rounded-lg text-xs font-semibold transition-transform active:scale-95">
          Buy
        </button>
      </td>
    </motion.tr>
  );
}
