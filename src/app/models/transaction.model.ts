export type Category = 'Necesidades' | 'Deseos' | 'Ahorros';

export interface Transaction {
  id: string;
  name: string;
  budgeted: number;
  actual: number;
  category?: Category;
  date?: string;
  paid?: boolean;
}