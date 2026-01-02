"use client";
import { Sparklines, SparklinesLine } from "react-sparklines";

export default function MiniSparkline({ data }: { data: number[] }) {
  return (
    <div className="w-[100px] h-[32px]">
      <Sparklines data={data} width={100} height={30} margin={4}>
        <SparklinesLine color="#34d399" />
      </Sparklines>
    </div>
  );
}
