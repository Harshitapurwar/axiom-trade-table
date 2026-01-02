"use client";
import { useState } from "react";
import { Token } from "@/types/token";

export function useSort(data: Token[]) {
  const [sortKey, setSortKey] = useState<keyof Token>("marketCap");
  const [direction, setDirection] = useState<"asc" | "desc">("desc");

  const sorted = [...data].sort((a, b) =>
    direction === "asc"
      ? (a[sortKey] as number) - (b[sortKey] as number)
      : (b[sortKey] as number) - (a[sortKey] as number)
  );

  const toggleSort = (key: keyof Token) => {
    if (key === sortKey) {
      setDirection(direction === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setDirection("desc");
    }
  };

  return { sorted, sortKey, direction, toggleSort };
}
