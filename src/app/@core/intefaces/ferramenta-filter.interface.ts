export interface FerramentaFilter {
    ferramenta: number;
    endpoint: string;
    field?: string; // campo utilizado para filtrar os dados
    value?: number; // valor utilizado para filtrar os dados
    collection?: string;
    isArray?: boolean;
}


