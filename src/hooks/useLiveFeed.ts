import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateLivePrice } from "@/state/tokensSlice";
import type { AppDispatch } from "@/state/store";

export function useLiveFeed() {
  const dispatch: AppDispatch = useDispatch();

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(
        updateLivePrice({
          id: String(Math.floor(Math.random() * 2) + 1),
          marketCap: Math.floor(Math.random() * 70000),
          change: +(Math.random() * 12 - 6).toFixed(2),
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [dispatch]);
}
