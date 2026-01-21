import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { Contract, ContractStatus } from '@/types/contract';
import { Blueprint } from '@/types/blueprint';
import { canTransition } from '@/features/contracts/lifecycle';

interface ContractState {
  blueprints: Blueprint[];
  contracts: Contract[];

  addBlueprint: (bp: Blueprint) => void;
  addContract: (contract: Contract) => void;
  transitionContract: (id: string, to: ContractStatus) => void;
}

export const useContractStore = create<ContractState>()(
  persist(
    (set): ContractState => ({
      blueprints: [],
      contracts: [
        {
          id: '1',
          name: 'Sample NDA',
          blueprintId: 'nda-v1',
          status: 'CREATED',
          fieldValues: {},
          createdAt: new Date().toISOString(),
        },
      ],

      addBlueprint: (bp) =>
        set((state) => ({
          blueprints: [...state.blueprints, bp],
        })),

      addContract: (contract) =>
        set((state) => ({
          contracts: [...state.contracts, contract],
        })),

      transitionContract: (id, to) =>
        set((state) => ({
          contracts: state.contracts.map((c) => {
            if (c.id !== id) return c;
            if (!canTransition(c.status, to)) return c;
            return { ...c, status: to };
          }),
        })),
    }),
    { name: 'contract-platform' }
  )
);
