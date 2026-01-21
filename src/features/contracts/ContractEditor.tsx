export function ContractEditor({ contractId }: { contractId: string }) {
  const contract = useContractStore(
    (s) => s.contracts.find((c) => c.id === contractId)!
  );

  const locked = ['LOCKED', 'REVOKED'].includes(contract.status);

  if (locked) {
    return <p className="text-red-500">This contract is immutable.</p>;
  }

  return (
    <div className="relative">
      {/* Render fields using x/y coordinates */}
    </div>
  );
}
