export type API_Pessoa = {
    [key: string]: any;
    cpId?: number;
    cpCodigo?: number;
    cpTipoPessoa?: number;
    cpSituacao?: number;
    cpStatus?:number;
    cpRazaoSoc?: string;
    cpFantasia?: null;
    cpContatoNome?: null;
    cpContatoFone?: null;
    cpCnpjOuCpf?: null;
    cpCnpj?: string;
    cpCpf?: string;
    cpInscEst?: null;
    cpInscMun?: null;
    cpIdCrtCadcrtResumido?: IdCrtCadcrtResumido;
    cpCep?: null;
    cpEndereco?: null;
    cpNumero?: null;
    cpCondominio?: null;
    cpComplemento?: null;
    cpReferencia?: null;
    cpIdRegiaoCadregiaoResumido?: IdRegiaoCadregiaoResumido;
    cpIdQuadranteCadquadranteResumido?: QuadranteResumido;
    cpDtAberturaOuNasc?: null;
    cpConsumidorFinal?: number;
    cpEmail?: null;
    cpSite?: null;
    eventos?: null;
    cpDathorInc?: null;
    cpCodusrInc?: number;
    cpOrigemInc?: null;
    cpDathorUeve?: string;
    cpCodusrUeve?: number;
    cpOrigemUeve?: null;
    cpIdBairroCadbaiResumido?: CadbaiResumido;
    cpIdClassCadclasPessoasResumido: CpIdClassCadclasPessoasResumido;
    cpIdCnaeCadcnaeResumido?: CpIdCnaeCadcnaeResumido;
    cpIdLocCadlocResumido?: CadlocResumido;
    cpIdVendCadpessoasResumido?: CadpessoasResumido;
    cpIdZonaCadzonaResumido?: IdZonaCadzonaResumido;
    cadpessoasFat?: CadpessoasFat;
    cadpessoasLicencas?: CadpessoasLicenca[];
    cadpessoasDadospessoa?: CadpessoasDadospessoa;
    cadpessoasClassificacao?: CadpessoasClassificacao[];
    cadpessoasObs?: CadpessoasObs;
    cadpessoasDoc?: CadpessoasDoc[];
    cadpessoasRede?: CadpessoasRede;
    cadpessoasVendedor?: any[];
    cadpessoasTipos?: any[];
    cadpessoasRefpessoal?: CadpessoasRefpessoal[];
    cadpessoasRefcom?: CadpessoasRefcom[];
    cadpessoasRefban?: CadpessoasRefban[];
    cadpessoasRedeSocial?: CadpessoasRedeSocial[];
    cadpessoasContato?: CadpessoasContato[];
    cadpessoasSocios?: CadpessoasSocio[];
    cadpessoasEnderecos?: CadpessoasEndereco[];
    cadpessoasCnae?: any[];
    cadpessoasFuncDep?: any[];
}

export type CadpessoasClassificacao = {
    cpcIdPessoa?: number;
    cpcIdClassif?: number;
    cadclasPessoasResumido?: CadclasPessoasResumido;
}

export type CadclasPessoasResumido = {
    ccId?: number;
    ccNome?: string;
    ccIdCatCadcategoriaPessoasResumido?: CcIdCatCadcategoriaPessoasResumido;
    ccIdGrupoCadgruPessoasResumido?: CcIdGrupoCadgruPessoasResumido;
    ccIdRamoAtvCadramoAtivPessoasResumido?: CcIdRamoAtvCadramoAtivPessoasResumido;
    ccIdSubCatCadsubCategoriaPessoasResumido?: CcIdSubCatCadsubCategoriaPessoasResumido;
    ccIdSubGrupoCadsubGrupoPessoasResumido?: CcIdSubGrupoCadsubGrupoPessoasResumido;
}

export type CcIdCatCadcategoriaPessoasResumido = {
    ctpId?: number;
    ctpNome?: string;
}

export type CadtpPessoasResumido = {
    tpId?: number;
    tpNome?: string;
}

export type CcIdGrupoCadgruPessoasResumido = {
    gpId?: number;
    gpNome?: string;
}

export type CcIdRamoAtvCadramoAtivPessoasResumido = {
    rapId?: number;
    rapNome?: string;
}

export type CcIdSubCatCadsubCategoriaPessoasResumido = {
    scpId?: number;
    scpNome?: string;
}

export type CcIdSubGrupoCadsubGrupoPessoasResumido = {
    sgpId?: number;
    sgpNome?: string;
}

export type CadpessoasContato = {
    cpcId?: number;
    cpcIdPessoa?: number;
    cpcNome?: string;
    cpcEmail?: string;
    cpcTelefone?: null | string;
    cpcCargo?: null | string;
}

export type CadpessoasDadospessoa = {
    cpdIdPessoa?: number;
    cpdNome?: string;
    cpdTelefone?: string;
    cpdProfissao?: string;
    cpdEmpresa?: string;
    cpdDtNasc?: string;
    cpdCpf?: string;
    cpfRgEmissor?: string;
    cpdRgEmissor?: string;
    cpfHabilitacao?: string;
    cpfCtps?: string;
    cpdHabilitacao?: string;
    cpdCtps?: string;
    cpdCjNome?: string;
    cpdCjFone?: string;
    cpdCjProfissao?: string;
    cpdCjEmpresa?: string;
    cpdCjDtNasc?: string;
    cpdCjCpf?: string;
    cpdCjRgEmissor?: string;
    cpdCjHabilitacao?: string;
    cpdCjCtps?: string;

    cpfCjNome?: string,
    cpfCjFone?: string,
    cpfCjProfissao?: string,
    cpfCfEmpresa?: string,
    cpfCfDtNasc?: string,
    cpfCfCpf?: string,
    cpfCfRgEmissor?: string,
    cpfCfHabilitacao?: string,
    cpfCfCtps?: string
}

export type CadpessoasDoc = {
    cpdId?: number;
    cpdIdCadpessoas?: number;
    cpdTipoDocumento?: number;
    cpdNome?: string;
    cpdDtVcto?: null;
    cpdFormato?: string;
    cpdObs?: string;
    cpdUrl?: string;
}

export type CadpessoasEndereco = {
    cpeId?: number;
    cpeIdPessoa?: number;
    cpeTipoEndereco?: number;
    cpeCep?: string;
    cpeLogradouro?: string;
    cpeNumero?: string;
    cpeCondominio?: string;
    cpeComplemento?: string;
    cpeReferencia?: string;
    cpeEmail?: string;
    cpeSite?: string;
    cpeIdBairrocadbaiResumido?: CadbaiResumido;
    cpeIdLocCadbaiCadlocResumido?: CadlocResumido;
    cpeIdZonaCadzonaResumido?: IdZonaCadzonaResumido;
    cpeIdRegiaoCadregiaoResumido?: IdRegiaoCadregiaoResumido;
    cpeIdQuadranteResumido?: QuadranteResumido;
}

export type CadbaiResumido = {
    cbId?: number;
    cbNome?: string;
}

export type CpIdClassCadclasPessoasResumido = {
    ccId?: number,
    ccNome: string
}

export type cadredeSocial = {
    id?: number;
    name?: string;
}

export type CadlocResumido = {
    lId?: number;
    lNome?: string;
    lEstado?: string;
    lCodibge?: null;
    lCodpref?: null;
    lEstadoCadufResumido?: LEstadoCadufResumido;
}

export type LEstadoCadufResumido = {
    ufId?: number;
    ufSigla?: string;
    ufNomeEstado?: string;
    ufNomeCapital?: string;
    ufCodigoIbge?: string;
    ufIdRegiao?: number;
    ufIdPaisCadpaisResumido?: UfIdPaisCadpaisResumido;
}

export type UfIdPaisCadpaisResumido = {
    cpId?: number;
    cpNome?: string;
}

export type QuadranteResumido = {
    cqId?: number;
    cqNome?: string;
}

export type IdRegiaoCadregiaoResumido = {
    crId?: number;
    crNomeRegiao?: string;
}

export type IdZonaCadzonaResumido = {
    czId?: number;
    czNome?: string;
}

export type CadpessoasFat = {
    cpfIdPessoa?: number;
    cpfTipoFrete?: number;
    cpfIdCrtCadcrtResumido?: IdCrtCadcrtResumido;
    cpfConsFinal?: number;
    cpfIsento?: number;
    cpfAliquotaEspecial?: number;
    cpfDescEsp?: number;
    cpfLimCred?: number;
    cpfBloqVendasAPrazo?: number;
    cpfBloqConvenios?: number;
    cpfIdCcuCredCadccuContasResumido?: CpfIdCcuCadccuContasResumido;
    cpfIdCcuDebCadccuContasResumido?: CpfIdCcuCadccuContasResumido;
    cpfIdContaCadcaixaContasResumido?: CpfIdContaCadcaixaContasResumido;
    cpfIdConvCadpessoasResumido?: CadpessoasResumido;
    cpfIdDepCredCaddptoContasResumido?: CpfIdDepCaddptoContasResumido;
    cpfIdDepDebCaddptoContasResumido?: CpfIdDepCaddptoContasResumido;
    cpfIdPlanoContasCredCadplanoContasResumido?: CpfIdPlanoContasCredCadplanoContasResumido;
    cpfIdPlanoContasDebCadplanoContasResumido?: CpfIdPlanoContasDebCadplanoContasResumido;
    cpfIdPoliticaVendasCadpoliticaVendasResumido?: CpfIdPoliticaVendasCadpoliticaVendasResumido;
    cpfIdSetorCredCadsetorContasResumido?: CpfIdSetorCadsetorContasResumido;
    cpfIdSetorDebCadsetorContasResumido?: CpfIdSetorCadsetorContasResumido;
    cpfIdTraCadpessoasResumido?: CadpessoasResumido;
}

export type CpfIdCcuCadccuContasResumido = {
    ccId?: number;
    ccCodigo?: number;
    ccNome?: string;
    ccNatdc?: string;
    ccCoddre?: number;
    ccExpCodccuCred?: number;
    ccExpCodccuDeb?: number
}

export type CpfIdContaCadcaixaContasResumido = {
    ccId?: number;
    ccNome?: string;
    ccIdBanco?: number;
}

export type CadpessoasResumido = {
    cpId?: number;
    cpCodigo?: number;
    cpRazaoSoc?: string;
    cpFantasia?: null;
    cpContatoFone?: null;
    cpCnpjOuCpf?: null;
    cpCpf?: string;
    cpIdCrt?: number;
    cpIdQuadrante?: number;
    cpIdLocCadlocResumido?: CadlocResumido;
}

export type IdCrtCadcrtResumido = {
    crtId?: number;
    crtCodigo?: number
    crtNome?: string;
}

export type CpfIdDepCaddptoContasResumido = {
    dcId?: number;
    dcCodigo?: number
    dcNome?: string;
}

export type CpfIdPlanoContasCredCadplanoContasResumido = {
    cpcId?: number;
    cpcNome?: string
}

export type CpfIdPlanoContasDebCadplanoContasResumido = {
    cpcId?: number,
    cpcNome?: string
}

export type CpfIdPoliticaVendasCadpoliticaVendasResumido = {
    cpvId?: number;
    cpvNome?: string;
}

export type CpfIdSetorCadsetorContasResumido = {
    cscId?: number;
    cscNome?: string;
}

export type CadpessoasLicenca = {
    cplId?: number;
    cplIdPessoa?: number;
    cplNome?: string;
    cplIdLicencacadlicencasResumido?: CplIdLicencacadlicencasResumido;
    cplNumLicencas?: string;
    cplDtvcto?: null;
}

export type CplIdLicencacadlicencasResumido = {
    lcId?: number;
    lcTipo?: string;
    lcExpedidor?: string;
}

export type CadpessoasObs = {
    cpoObs?: string;
}

export type CadpessoasRede = {
    rpIdPessoa?: number;
    rpIdRedeCadredePessoasResumido?: RpIdRedeCadredePessoasResumido;
}

export type RpIdRedeCadredePessoasResumido = {
    rpId?: number;
    rpNome?: string;
}

export type CadpessoasRedeSocial = {
    rsId?: number;
    rsIdPessoa?: number;
    rsIdRedeCadredeSocialResumido?: RsIdRedeCadredeSocialResumido;
    rsEndereco?: string;
}

export type RsIdRedeCadredeSocialResumido = {
    rsId?: number;
    rsNome?: string;
}

export type CadpessoasRefban = {
    prbId?: number;
    prbIdPessoa?: number;
    prbAgencia?: string;
    prbConta?: string;
    prbGerente?: string;
    prbTelefone?: string;
    prbObs?: string;
    prbIdBancoCadbcoResumido?: PrbIdBancoCadbcoResumido;
}

export type PrbIdBancoCadbcoResumido = {
    bId?: number;
    bNome?: string;
    bSite?: string;
}

export type CadpessoasRefcom = {
    cprcId?: number;
    cprcIdPessoa?: number;
    cprcNome?: string;
    cprcContato?: string;
    cprcTelefone?: string;
    cprcObs?: string;
}

export type CadpessoasRefpessoal = {
    cprpId?: number;
    cprpIdPessoa?: number;
    cprpNome?: string;
    cprpCelular?: string;
    cprpTelefone?: string;
    cprpObs?: string;
}

export type CadpessoasSocio = {
    cpsId?: number;
    cpsIdPessoa?: number;
    cpsCpf?: string;
    cpsNome?: string;
    cpsEmail?: string;
    cpsIdCargoCadcargoResumido?: CpsIdCargoCadcargoResumido;
    cpsTelefone?: string;
    cpsAssinaConjunto?: number;
    cpsDtNasc?: null;
    cpsQuota?: number;
}

export type CpsIdCargoCadcargoResumido = {
    cgId?: number;
    cgNome?: string;
}

export type CpIdCnaeCadcnaeResumido = {
    cnaeId?: number;
    cnaeCodcnae?: number;
    cnaeNome?: string;
    cnaeCodservPrinc?: string;
}
