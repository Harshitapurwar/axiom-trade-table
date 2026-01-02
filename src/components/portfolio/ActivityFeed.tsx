import type { Activity } from "./dummy";

export default function ActivityFeed({ list }: { list: Activity[] }) {
  return (
    <div className="bg-[#1C1D21] rounded-lg border border-[#2A2B2E] p-4 h-[300px] overflow-y-auto">
      <h2 className="text-lg font-semibold mb-3">Activity</h2>
      {list.length === 0 && (
        <p className="text-gray-500 text-sm">No recent activity</p>
      )}
      {list.map((a) => (
        <div key={a.id} className="flex justify-between text-sm border-b border-[#2A2B2E] py-2">
          <span>{a.type} {a.token}</span>
          <span>${a.usd.toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
}
