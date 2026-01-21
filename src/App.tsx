
import { ContractDashboard } from '@/features/contracts/ContractDashboard';

export default function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-start pt-24">
      
      {/* TITLE (Top of Pyramid) */}
      <h1 className="text-4xl font-bold mb-12 text-zinc-900">
        Contract Management Platform
      </h1>

      {/* DASHBOARD (Center of Pyramid) */}
      <ContractDashboard />

    </main>
  );
}
