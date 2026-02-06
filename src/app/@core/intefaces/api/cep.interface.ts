interface CidadeResponse {
    id: number;
    nome: string;
    estado: string;
    ibge: string;
    codigoPais: string;
    codigoPrefeitura: string;
    pais: string;
  }
  
  interface CadBairroResumido {
    cbId: number;
    cbNome: string;
  }
  
export interface API_Cep {
    cep: string;
    logradouro: string;
    bairro: string;
    localidade: string;
    uf: string;
    ibge: string;
    cidadeResponse: CidadeResponse;
    cadbairroResumido: CadBairroResumido;
  }
