interface CadufResumido {
  ufSigla: string;
  ufId: number | null;
  ufNomeEstado: string;
  ufNomeCapital: string;
  ufCodigoIbge: string;
  ufIdRegiao: number | null;
  ufIdPaisCadpaisResumido: {
    cpId: number | null;
    cpNome: string;
  };
}

interface LocCadlocResumido {
  lId: number | null;
  lNome: string;
  lEstado: string;
  lCodpref: string;
  lCodibge: string;
  cadufResumido: CadufResumido;
}

interface CpConvCadpessoasResumido {
  cpId: number | null;
  cpRazaoSoc: string;
  cpFantasia: string;
  cpContatoFone: string;
  cpCnpjOuCpf: string;
  cpIdLocCadlocResumido: LocCadlocResumido;
}

interface CcContasResumido {
  ccId: number | null;
  ccCodigo: string;
  ccNome: string;
  ccNatdc: string;
}

interface DptoContasResumido {
  dcId: number | null;
  dcNome: string;
}

interface PlanoContasResumido {
  cpcId: number | null;
  cpcNome: string;
}

interface PoliticaVendasResumido {
  cpvId: number | null;
  cpvNome: string;
}

interface SetorContasResumido {
  cscId: number | null;
  cscNome: string;
}

interface PessoaResumido {
  cpId: number | null;
  cpRazaoSoc: string;
  cpFantasia: string;
  cpContatoFone: string;
  cpCnpjOuCpf: string;
  cpIdLocCadlocResumido: LocCadlocResumido;
}

export interface Faturamento {
  cpId: number | null;
  cpfIdTra: number | null;
  cpfTipoFrete: number;
  cpfIdPlanoContasCred: number | null;
  cpfIdSetor: number | null;
  cpfIdCrt: number | null;
  cpfDescEsp: string | null;
  cpfBloqVendasAPrazo: number | null;
  cpfBloqConvenios: number | null;
  cpfIdConv: number | null;
  cpfIdPoliticaVendas: number | null;
  cpfIdDepCred: number | null;
  cpfIdDepDeb: number | null;
  cpfIdPlanoContasDeb: number | null;
  cpfConsFinal: number | null;
  cpfIdCcuCred: number | null;
  cpfIdCcuDeb: number | null;
  cpfIsento: number | null;
  cpfLimCred: number | null;
  cpfIdConta: number | null;
  cpfAliquotaEspecial: number | null;
  cpfIdCcuCredCadccuContasResumido: CcContasResumido;
  cpfIdCcuDebCadccuContasResumido: CcContasResumido;
  cpfIdContaCadcaixaContasResumido: {
    ccId: number | null;
    ccNome: string;
    ccIdBanco: number | null;
  };
  cpfIdConvCadpessoasResumido: CpConvCadpessoasResumido;
  cpfIdDepCredCaddptoContasResumido: DptoContasResumido;
  cpfIdDepDebCaddptoContasResumido: DptoContasResumido;
  cpfIdPlanoContasCredCadplanoContasResumido: PlanoContasResumido;
  cpfIdPlanoContasDebCadplanoContasResumido: PlanoContasResumido;
  cpfIdPoliticaVendasCadpoliticaVendasResumido: PoliticaVendasResumido;
  cpfIdSetorCadsetorContasResumido: SetorContasResumido;
  cpfIdTraCadpessoasResumido: PessoaResumido;
  cpfIdCrtCadcrtResumido: {
    crtId: number | null;
    crtNome: string;
  };
}

