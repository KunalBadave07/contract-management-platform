import { useContractStore } from '@/store/contractStore';
import { Contract, ContractStatus } from '@/types/contract';

const statusStyle: Record<ContractStatus, string> = {
  CREATED: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
  APPROVED: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
  SENT: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
  SIGNED: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  LOCKED: 'bg-zinc-500/20 text-zinc-300 border-zinc-500/40',
  REVOKED: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
};

export function ContractDashboard() {
  const contracts = useContractStore((s) => s.contracts);
  const transitionContract = useContractStore((s) => s.transitionContract);

  const actions: Record<ContractStatus, ContractStatus[]> = {
    CREATED: ['APPROVED', 'REVOKED'],
    APPROVED: ['SENT'],
    SENT: ['SIGNED', 'REVOKED'],
    SIGNED: ['LOCKED'],
    LOCKED: [],
    REVOKED: [],
  };

  return (
    <div className="flex justify-center mt-16">
      <div className="w-full max-w-6xl rounded-2xl 
        bg-zinc-900/70 backdrop-blur-xl
        border border-white/10 shadow-2xl">

        {/* HEADER STRIP */}
        <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center">
          <h2 className="text-lg font-semibold tracking-wide">
            Contracts
          </h2>
          <span className="text-xs text-zinc-400">
            Lifecycle-driven dashboard
          </span>
        </div>

        {/* TABLE */}
        <div className="px-6 py-4">
          <table className="w-full text-sm">
            <thead className="text-zinc-400">
              <tr>
                <th className="py-3 text-left">Name</th>
                <th className="py-3 text-left">Blueprint</th>
                <th className="py-3 text-left">Status</th>
                <th className="py-3 text-left">Date</th>
                <th className="py-3 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {contracts.map((c: Contract) => (
                <tr
                  key={c.id}
                  className="group border-t border-white/5 
                    hover:bg-white/5 transition-all"
                >
                  <td className="py-4 font-medium">{c.name}</td>
                  <td className="py-4 text-zinc-400">{c.blueprintId}</td>

                  <td className="py-4">
                    <span
                      className={`px-3 py-1 text-xs rounded-full border 
                        ${statusStyle[c.status]}`}
                    >
                      {c.status}
                    </span>
                  </td>

                  <td className="py-4 text-zinc-400">
                    {new Date(c.createdAt).toLocaleDateString()}
                  </td>

                  <td className="py-4">
                    <div className="flex gap-2 opacity-0 
                      group-hover:opacity-100 transition">
                      {actions[c.status].map((next) => (
                        <button
                          key={next}
                          onClick={() => transitionContract(c.id, next)}
                          className="px-3 py-1 text-xs rounded-full 
                            bg-gradient-to-r from-fuchsia-500 to-indigo-500
                            hover:shadow-lg hover:scale-105
                            transition-all"
                        >
                          {next}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
