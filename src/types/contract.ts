export type ContractStatus =
  | 'CREATED'
  | 'APPROVED'
  | 'SENT'
  | 'SIGNED'
  | 'LOCKED'
  | 'REVOKED';

export interface Contract {
  id: string;
  name: string;
  blueprintId: string;
  status: ContractStatus;
  fieldValues: Record<string, unknown>;
  createdAt: string;
}
