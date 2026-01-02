import WalletManager from "@/components/trackers/WalletManager";

export default function TrackersPage() {
  return (
    <main className="pt-16 px-6 bg-[#0F1012] min-h-screen text-white">
      <h1 className="text-3xl font-semibold">Wallet Manager</h1>
      <p className="text-gray-400 text-sm mb-6">Track wallets & get alerts</p>
      <WalletManager />
    </main>
  );
}
