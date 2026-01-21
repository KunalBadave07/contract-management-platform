export type FieldType = 'text' | 'date' | 'signature' | 'checkbox';

export interface BlueprintField {
  id: string;
  label: string;
  type: FieldType;
  x: number;
  y: number;
}

export interface Blueprint {
  id: string;
  name: string;
  fields: BlueprintField[];
  createdAt: string;
}
