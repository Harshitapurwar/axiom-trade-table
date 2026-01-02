"use client";
import { useEffect, useRef } from "react";

export default function TradingChart() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    // load widget
    const containerId = ref.current.id;

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;
    script.onload = () => {
      // @ts-expect-error TradingView global
      new TradingView.widget({
        symbol: "BINANCE:BTCUSDT",
        interval: "15",
        container_id: containerId,
        theme: "dark",
        style: "1",
        locale: "en",
        width: "100%",
        height: "100%",
      });
    };

    document.body.appendChild(script);

    return () => {
      if (script && document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return <div id="tv_chart_container" ref={ref} className="w-full h-full" />;
}
