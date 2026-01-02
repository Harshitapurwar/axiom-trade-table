import TradingChart from "./TradingChart";
import OrderBook from "./OrderBook";
import TradePanel from "./TradePanel";
import PositionCard from "./PositionCard";

export default function PerpsLayout() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 px-6 pb-6">
      
      {/* Chart Left */}
      <div className="xl:col-span-8 bg-[#1C1D21] rounded-lg border border-[#2A2B2E] h-[600px]">
        <TradingChart />
      </div>

      {/* Orderbook Right */}
      <div className="xl:col-span-4 grid gap-4">
        <OrderBook />
        <TradePanel />
        <PositionCard />
      </div>
    </div>
  );
}
