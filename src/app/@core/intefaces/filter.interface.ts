const conditions = [
    "<<",   // inicio igual
    "!<",   // inicio diferente
    "^^",   // contenha
    "!^",   // não contenha
    "=",    // igual
    "<>",
    ">",
    "<"  // diferente
] as const

export type Condicao = typeof conditions[number]

export interface Filter {
    nomeDoCampo: string;
    condicao: Condicao;
    valor: any;
}

export interface NewFilter {
  nomeDoCampo: string;
  condicao: Condicao;
  valor: any;
}

export interface FiltrosGenericosList {
  filtrosGenericosList: NewFilter[],
  size?:number, page?: number;
}
