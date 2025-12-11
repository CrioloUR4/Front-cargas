export interface ItemMaterial {
  material: string;
  descricao: string;
  unidade: string;
  quantidade: string;
}

export interface Carga {
  dt: string;
  peso: string;
  regiao: string;
  data_hora: string;
  origem: string;
  clientes: string;
  municipio: string;
  uf: string;
  itens_material: ItemMaterial[];
  first_seen: string;
  duration_seconds?: number;
  exit_time?: string;
  isNew?: boolean; // Front-end helper property
}

export interface FilterState {
  search: string;
  uf: string;
  regiao: string;
  onlyNew: boolean;
}

export type ColumnId = 'status' | 'dt' | 'regiao' | 'cliente' | 'peso' | 'acoes';

export interface ColumnDef {
  id: ColumnId;
  label: string;
  visible: boolean;
}

export interface ColumnFilters {
  status: string;
  dt: string;
  regiao: string[]; // Alterado para array para suportar multi-select
  cliente: string;
  peso: string;
}