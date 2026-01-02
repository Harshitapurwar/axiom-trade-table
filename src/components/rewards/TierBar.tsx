export default function TierBar({ progress }: { progress: number }) {
  return (
    <div className="w-full bg-[#1F2022] rounded-lg h-3 relative">
      <div
        className="bg-blue-500 rounded-lg h-full transition-all"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
