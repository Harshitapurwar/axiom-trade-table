import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateLivePrice } from "@/state/tokensSlice";
import type { AppDispatch } from "@/state/store";

export default function useWebSocketMock() {
  const dispatch: AppDispatch = useDispatch();

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(
        updateLivePrice({
          id: String(Math.floor(Math.random() * 4)),   // random token id
          marketCap: Math.floor(Math.random() * 60000), // fake updated market cap
          change: +(Math.random() * 10 - 5).toFixed(2), // -5% to +5%
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [dispatch]);
}
