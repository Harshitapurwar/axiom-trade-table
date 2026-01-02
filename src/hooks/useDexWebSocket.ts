"use client";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateLivePrice } from "@/state/tokensSlice";
import type { AppDispatch } from "@/state/store";

export function useDexWebSocket(ids: string[]) {
  const dispatch: AppDispatch = useDispatch();

  useEffect(() => {
    if (!ids.length) return;

    const ws = new WebSocket("wss://io.dexscreener.com/dex/screener/pairs");

    ws.onopen = () => {
      ws.send(JSON.stringify({ method: "subscribe", pairs: ids }));
    };

    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);
      if (!data || !data.p) return;

      const update = data.p;
      dispatch(
        updateLivePrice({
          id: update.pairAddress,
          marketCap: update.marketCap ?? 0,
          change: update.priceChange?.h24 ?? 0,
        })
      );
    };

    return () => ws.close();
  }, [ids, dispatch]);
}
