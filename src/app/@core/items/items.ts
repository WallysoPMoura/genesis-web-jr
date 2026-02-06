import { Items } from "../intefaces/dropdown";

export const PESSOAS: Items = [
  { value: 0, label: 'Pessoa Física' },
  { value: 1, label: 'Pessoa Juridica' },
]

export const STATUS: Items = [
  { value: 0, label: 'Ativo' },
  { value: 1, label: 'Inativo' },
]

export const SITUACAO: Items = [
  { value: 0, label: 'Aguardando Liberação' },
  { value: 1, label: 'Liberado' },
  { value: 2, label: 'Suspenso' },
]

export const REGIME: Items = [
  { value: 0, label: 'INDEFINIDO' },
  { value: 1, label: 'SIMPLES NACIONAL' },
  { value: 2, label: 'SIMPLES NACIONAL COM EXCESSO DE SUBLIMITE DE RECEITA BRUTA' },
  { value: 3, label: 'REGIME NORMAL' },
]

export const DEFAULT: Items = [
  { value: -1, label: 'ITEMS NOT ADDED' }
]

export const LICENCAS: Items = [
  { value: 0, label: 'Nenhum' },
  { value: 1, label: 'Anvisa' },
  { value: 2, label: 'Polícia Federal' },
  { value: 3, label: 'Exercito' },
]

export const REDES: Items = [
  { value: 0, label: 'Nenhum' },
  { value: 1, label: 'INSTAGRAM' },
  { value: 2, label: 'E-MAIL' },
  { value: 3, label: 'FACEBOOK' },
]

export const ASSINATURAS: Items = [
  { value: 1, label: 'SIM' },
  { value: 0, label: 'NÂO' },
]

export const FRETES: Items = [
  { value: 0, label: 'CIF EMITENTE' },
  { value: 1, label: 'FOB DESTINATÁRIO' },
  { value: 2, label: 'POR CONTA DE TERCEIROS' },
  { value: 3, label: 'TRANSPORTE PROPRIO POR CONTA DO EMITENTE' },
  { value: 4, label: 'TRANSPORTE PROPRIO POR CONTA DO DESTINATARIO' },
  { value: 9, label: 'SEM FRETE' },
]

export const YES_NO: Items = [
  { value: 1, label: 'SIM' },
  { value: 2, label: 'NÂO' },
]

export const SITUACAOPROD: Items = [
  { value: 0 , label: 'ATIVO' },
  { value: 1 , label: 'INATIVO' },
  { value: 2 , label: 'TEM ESTOQUE' },
  { value: 3 , label: 'NÃO TEM ESTOQUE' }
];


export const ORIGEM: Items = [
  { value: 0, label: 'NACIONAL, EXCETO AS INDICADAS NOS CÓDIGOS 3, 4, 5 E 8' },
  { value: 1, label: 'ESTRANGEIRA - IMPORTAÇÃO DIRETA, EXCETO A INDICADA NO CÓDIGO 6' },
  { value: 2, label: 'ESTRANGEIRA - ADQUIRIDA NO MERCADO INTERNO, EXCETO A INDICADA NO CÓDIGO 7' },
  { value: 3, label: 'NACIONAL, MERCADORIA OU BEM COM CONTEÚDO DE IMPORTAÇÃO SUPERIOR A 40% (QUARENTA POR CENTO) E INFERIOR OU IGUAL A 70% (SETENTA POR CENTO)' },
  { value: 4, label: 'NACIONAL, CUJA PRODUÇÃO TENHA SIDO FEITA EM CONFORMIDADE COM OS PROCESSOS PRODUTIVOS BÁSICOS DE QUE TRATAM O DECRETO-LEI Nº 288/67, E AS LEIS NOS 8.248/91, 8.387/91, 10.176/01 E 11.484/07' },
  { value: 5, label: 'NACIONAL, MERCADORIA OU BEM COM CONTEÚDO DE IMPORTAÇÃO INFERIOR OU IGUAL A 40% (QUARENTA POR CENTO)' },
  { value: 6, label: 'ESTRANGEIRA - IMPORTAÇÃO DIRETA, SEM SIMILAR NACIONAL, CONSTANTE EM LISTA DE RESOLUÇÃO CAMEX E GÁS NATURAL' },
  { value: 7, label: 'ESTRANGEIRA - ADQUIRIDA NO MERCADO INTERNO, SEM SIMILAR NACIONAL, CONSTANTE EM LISTA DE RESOLUÇÃO CAMEX E GÁS NATURAL' },
  { value: 8, label: 'NACIONAL, MERCADORIA OU BEM COM CONTEÚDO DE IMPORTAÇÃO SUPERIOR A 70% (SETENTA POR CENTO)' }
];

export const ICMSIVA: Items = [
  { value: 0, label: 'A' },
  { value: 1, label: 'B' },
  { value: 2, label: 'C' },
  { value: 3, label: 'D' },
  { value: 4, label: 'E' },
  { value: 5, label: 'F' },
  { value: 6, label: 'G' },
  { value: 7, label: 'H' },
  { value: 8, label: 'I' },
];

export const ICMSTAB: Items = [
  { value: 'A', label: 'A' },
  { value: 'B', label: 'B' },
  { value: 'C', label: 'C' },
  { value: 'D', label: 'D' },
  { value: 'E', label: 'E' },
  { value: 'F', label: 'F' },
  { value: 'G', label: 'G' },
  { value: 'H', label: 'H' },
  { value: 'I', label: 'I' },
];


export const CST: Items = [
  { value: '00', label: '00 - Tributada integralmente' },
  { value: '10', label: '10 - Tributada e com cobrança do ICMS por substituição tributária' },
  { value: '20', label: '20 - Com redução de base de cálculo' },
  { value: '30', label: '30 - Isenta ou não tributada e com cobrança do ICMS por substituição tributária' },
  { value: '40', label: '40 - Isenta' },
  { value: '41', label: '41 - Não tributada' },
  { value: '50', label: '50 - Suspensão' },
  { value: '51', label: '51 - Diferimento' },
  { value: '60', label: '60 - ICMS cobrado anteriormente por substituição tributária' },
  { value: '70', label: '70 - Com redução de base de cálculo e cobrança do ICMS por substituição tributária' },
  { value: '90', label: '90 - Outras' },
];


export const MODALST: Items = [
  { value: 0, label: '0 - Preço Tabelado' },
  { value: 1, label: '1 - Lista Positiva' },
  { value: 2, label: '2 - Lista Negativa' },
  { value: 3, label: '3 - Lista Neutra' },
  { value: 4, label: '4 - Margem Valor Agregado' },
  { value: 5, label: '5 - Pauta' },
];

export const IPI: Items = [
  { value: '0', label: '0 - Entrada com Recuperação de Crédito' },
  { value: '1', label: '1 - Entrada Tributável com Alíquota Zero' },
  { value: '2', label: '2 - Entrada Isenta' },
  { value: '3', label: '3 - Entrada Não-Tributada' },
  { value: '4', label: '4 - Entrada Imune' },
  { value: '5', label: '5 - Entrada com Suspensão' },
  { value: '49', label: '49 - Outras Entradas' },
  { value: '50', label: '50 - Saída Tributada' },
  { value: '51', label: '51 - Saída Tributável com Alíquota Zero' },
  { value: '52', label: '52 - Saída Isenta' },
  { value: '53', label: '53 - Saída Não-Tributada' },
  { value: '54', label: '54 - Saída Imune' },
  { value: '55', label: '55 - Saída com Suspensão' },
  { value: '99', label: '99 - Outras Saídas' },
];


export const ENQUADRAMENTO: Items = [
  { value: 1, label: '1' }, { value: 2, label: '2' }, { value: 3, label: '3' },
  { value: 4, label: '4' }, { value: 5, label: '5' }, { value: 6, label: '6' },
  { value: 7, label: '7' }, { value: 101, label: '101' }, { value: 102, label: '102' },
  { value: 103, label: '103' }, { value: 104, label: '104' }, { value: 105, label: '105' },
  { value: 106, label: '106' }, { value: 107, label: '107' }, { value: 108, label: '108' },
  { value: 109, label: '109' }, { value: 110, label: '110' }, { value: 111, label: '111' },
  { value: 112, label: '112' }, { value: 113, label: '113' }, { value: 114, label: '114' },
  { value: 115, label: '115' }, { value: 116, label: '116' }, { value: 117, label: '117' },
  { value: 118, label: '118' }, { value: 119, label: '119' }, { value: 120, label: '120' },
  { value: 121, label: '121' }, { value: 122, label: '122' }, { value: 123, label: '123' },
  { value: 124, label: '124' }, { value: 125, label: '125' }, { value: 126, label: '126' },
  { value: 127, label: '127' }, { value: 128, label: '128' }, { value: 129, label: '129' },
  { value: 130, label: '130' }, { value: 131, label: '131' }, { value: 132, label: '132' },
  { value: 133, label: '133' }, { value: 134, label: '134' }, { value: 135, label: '135' },
  { value: 136, label: '136' }, { value: 137, label: '137' }, { value: 138, label: '138' },
  { value: 139, label: '139' }, { value: 140, label: '140' }, { value: 141, label: '141' },
  { value: 142, label: '142' }, { value: 143, label: '143' }, { value: 144, label: '144' },
  { value: 145, label: '145' }, { value: 146, label: '146' }, { value: 147, label: '147' },
  { value: 148, label: '148' }, { value: 149, label: '149' }, { value: 150, label: '150' },
  { value: 151, label: '151' }, { value: 152, label: '152' }, { value: 153, label: '153' },
  { value: 154, label: '154' }, { value: 155, label: '155' }, { value: 156, label: '156' },
  { value: 157, label: '157' }, { value: 158, label: '158' }, { value: 159, label: '159' },
  { value: 160, label: '160' }, { value: 161, label: '161' }, { value: 162, label: '162' },
  { value: 301, label: '301' }, { value: 302, label: '302' }, { value: 303, label: '303' },
  { value: 304, label: '304' }, { value: 305, label: '305' }, { value: 306, label: '306' },
  { value: 307, label: '307' }, { value: 308, label: '308' }, { value: 309, label: '309' },
  { value: 310, label: '310' }, { value: 311, label: '311' }, { value: 312, label: '312' },
  { value: 313, label: '313' }, { value: 314, label: '314' }, { value: 315, label: '315' },
  { value: 316, label: '316' }, { value: 317, label: '317' }, { value: 318, label: '318' },
  { value: 319, label: '319' }, { value: 320, label: '320' }, { value: 321, label: '321' },
  { value: 322, label: '322' }, { value: 323, label: '323' }, { value: 324, label: '324' },
  { value: 325, label: '325' }, { value: 326, label: '326' }, { value: 327, label: '327' },
  { value: 328, label: '328' }, { value: 329, label: '329' }, { value: 330, label: '330' },
  { value: 331, label: '331' }, { value: 332, label: '332' }, { value: 333, label: '333' },
  { value: 334, label: '334' }, { value: 335, label: '335' }, { value: 336, label: '336' },
  { value: 337, label: '337' }, { value: 338, label: '338' }, { value: 339, label: '339' },
  { value: 340, label: '340' }, { value: 341, label: '341' }, { value: 342, label: '342' },
  { value: 343, label: '343' }, { value: 344, label: '344' }, { value: 345, label: '345' },
  { value: 346, label: '346' }, { value: 347, label: '347' }, { value: 348, label: '348' },
  { value: 349, label: '349' }, { value: 350, label: '350' }, { value: 351, label: '351' },
  { value: 601, label: '601' }, { value: 602, label: '602' }, { value: 603, label: '603' },
  { value: 604, label: '604' }, { value: 605, label: '605' }, { value: 606, label: '606' },
  { value: 607, label: '607' }, { value: 608, label: '608' }, { value: 999, label: '999' }
];

export const PISCST: Items = [
  { value: 1, label: '01 - Operação Tributável com Alíquota Básica' },
  { value: 2, label: '02 - Operação Tributável com Alíquota Diferenciada' },
  { value: 3, label: '03 - Operação Tributável com Alíquota por Unidade de Medida de Produto' },
  { value: 4, label: '04 - Operação Tributável Monofásica – Revenda a Alíquota Zero' },
  { value: 5, label: '05 - Operação Tributável por Substituição Tributária' },
  { value: 6, label: '06 - Operação Tributável a Alíquota Zero' },
  { value: 7, label: '07 - Operação Isenta da Contribuição' },
  { value: 8, label: '08 - Operação sem Incidência da Contribuição' },
  { value: 9, label: '09 - Operação com Suspensão da Contribuição' },
  { value: 49, label: '49 - Outras Operações de Saída' },
  { value: 50, label: '50 - Operação com Direito a Crédito – Vinculada Exclusivamente a Receita Tributada no Mercado Interno' },
  { value: 51, label: '51 - Operação com Direito a Crédito – Vinculada Exclusivamente a Receita Não Tributada no Mercado Interno' },
  { value: 52, label: '52 - Operação com Direito a Crédito – Vinculada Exclusivamente a Receita de Exportação' },
  { value: 53, label: '53 - Operação com Direito a Crédito – Vinculada a Receitas Tributadas e Não-Tributadas no Mercado Interno' },
  { value: 54, label: '54 - Operação com Direito a Crédito – Vinculada a Receitas Tributadas no Mercado Interno e de Exportação' },
  { value: 55, label: '55 - Operação com Direito a Crédito – Vinculada a Receitas Não-Tributadas no Mercado Interno e de Exportação' },
  { value: 56, label: '56 - Operação com Direito a Crédito – Vinculada a Receitas Tributadas e Não-Tributadas no Mercado Interno, e de Exportação' },
  { value: 60, label: '60 - Crédito Presumido – Operação de Aquisição Vinculada Exclusivamente a Receita Tributada no Mercado Interno' },
  { value: 61, label: '61 - Crédito Presumido – Operação de Aquisição Vinculada Exclusivamente a Receita Não-Tributada no Mercado Interno' },
  { value: 62, label: '62 - Crédito Presumido – Operação de Aquisição Vinculada Exclusivamente a Receita de Exportação' },
  { value: 63, label: '63 - Crédito Presumido – Operação de Aquisição Vinculada a Receitas Tributadas e Não-Tributadas no Mercado Interno' },
  { value: 64, label: '64 - Crédito Presumido – Operação de Aquisição Vinculada a Receitas Tributadas no Mercado Interno e de Exportação' },
  { value: 65, label: '65 - Crédito Presumido – Operação de Aquisição Vinculada a Receitas Não-Tributadas no Mercado Interno e de Exportação' },
  { value: 66, label: '66 - Crédito Presumido – Operação de Aquisição Vinculada a Receitas Tributadas e Não-Tributadas no Mercado Interno, e de Exportação' },
  { value: 67, label: '67 - Crédito Presumido – Outras Operações' },
  { value: 70, label: '70 - Operação de Aquisição sem Direito a Crédito' },
  { value: 71, label: '71 - Operação de Aquisição com Isenção' },
  { value: 72, label: '72 - Operação de Aquisição com Suspensão' },
  { value: 73, label: '73 - Operação de Aquisição a Alíquota Zero' },
  { value: 74, label: '74 - Operação de Aquisição sem Incidência da Contribuição' },
  { value: 75, label: '75 - Operação de Aquisição por Substituição Tributária' },
  { value: 98, label: '98 - Outras Operações de Entrada' },
  { value: 99, label: '99 - Outras Operações' }
];








/*
export const TRANSPORTADORAS: Items = [
    { value: 1, label: "Transportadora A" },
    { value: 2, label: "Transportadora B" },
    { value: 3, label: "Transportadora C" },
    { value: 4, label: "Transportadora D" },
    { value: 5, label: "Transportadora E" },
];
*/

export const TIPOENDERECOS: Items = [
  { value: 0, label: "Endereço Residencial" },
  { value: 1, label: "Endereço Comercial" },
  { value: 2, label: "Endereço De Cobrança" },
  { value: 3, label: "Endereço Para Entrega" },
];

export const TIPOEMPRESA: Items = [
  { value: 0, label: "MATRIZ" },
  { value: 1, label: "FILIAL" }
]

export const FINALIDADE: Items = [
  { value: 0, label: 'RELATÓRIOS GERAIS' },
  { value: 1, label: 'DUPLICATAS' },
  { value: 2, label: 'ORÇAMENTO' },
  { value: 3, label: 'LISTA DE SEPARAÇÃO' },
  { value: 4, label: 'ORDEM PRODUÇÃO' },
  { value: 5, label: 'NOTA FISCAL ELETRÔNICA' },
]
export const TIPOPRODUTO: Items = [
  { value: '00', label: 'MERCADORIA PARA REVENDA' },
  { value: '01', label: 'MATÉRIA PRIMA' },
  { value: '02', label: 'EMBALAGEM' },
  { value: '03', label: 'PRODUTO EM PROCESSO' },
  { value: '04', label: 'PRODUTO ACABADO' },
  { value: '05', label: 'SUBPRODUTO' },
  { value: '06', label: 'PRODUTO INTERMEDIARIO' },
  { value: '07', label: 'MATERIAL DE USO E CONSUMO' },
  { value: '08', label: 'ATIVO IMOBILIZADO' },
  { value: '09', label: 'SERVIÇO' },
  { value: '10', label: 'OUTROS INSUMOS' },
  { value: '99', label: 'OUTROS' },
]

export const TIPOOPERACAO: Items = [
  { value: 0 , label: 'OPERAÇÃO COM CRÉDITO DO IMPOSTO' },
  { value: 1 , label: 'OPERAÇÃO SEM CRÉDITO DO IMPOSTO-ISENTAS' },
  { value: 2 , label: 'OPERAÇÃO SEM CRED. IMPOSTO-OUTRAS' },
  { value: 3 , label: 'ICMS RETIDO' },
  { value: 4 , label: 'FRETE COM CRÉDITO IMPOSTO' }
]

export const CSOSN: Items = [
  { value: '101' , label: 'TRIBUTADA PELO SIMPLES NACIONAL COM PERMISSÃO DE CRÉDITO' },
  { value: '102' , label: 'TRIBUTADA PELO SIMPLES NACIONAL SEM PERMISSÃO DE CRÉDITO' },
  { value: '103' , label: 'ISENÇÃO DO ICMS NO SIMPLES NACIONAL PARA FAIXA DE RECEITA BRUTA' },
  { value: '201' , label: 'TRIBUTADA PELO SIMPLES NACIONAL COM PERMISSÃO DE CRÉDITO E COM COBRANÇA DO ICMS POR SUBSTITUIÇÃO TRIBUTÁRIA' },
  { value: '202' , label: 'TRIBUTADA PELO SIMPLES NACIONAL SEM PERMISSÃO DE CRÉDITO E COM COBRANÇA DO ICMS POR SUBSTITUIÇÃO TRIBUTÁRIA' },
  { value: '203' , label: 'ISENÇÃO DO ICMS NO SIMPLES NACIONAL PARA FAIXA DE RECEITA BRUTA E COM COBRANÇA DO ICMS POR SUBSTITUIÇÃO TRIBUTÁRIA' },
  { value: '300' , label: 'IMUNE'},
  { value: '400' , label: 'NÃO TRIBUTADA PELO SIMPLES NACIONAL' },
  { value: '500' , label: 'ICMS COBRADO ANTERIORMENTE POR SUBSTITUIÇÃO TRIBUTÁRIA(SUBSTITUÍDO) OU POR ANTECIPAÇÃO' },
  { value: '900' , label: 'OUTRAS' }
]

export const PEDIDOS: Items = [
  { value: 0 , label: 'PEDIDO DE COMPRA' },
  { value: 1 , label: 'PEDIDO DE VENDAS' },
  { value: 2 , label: 'LICITAÇÕES' },
  { value: 3 , label: 'ORDEM DE SERVIÇOS' }
]

 export const CONTA: Items = [
    { label: 'Receber' , value: 0 },
    { label: 'Pagar' , value: 1 },
  ]


   export const SITUACAOCTA: Items = [
    { label: 'EM ABERTO' , value: 0 },
    { label: 'PAGO TOTAL' , value: 1 },
    { label: 'CANCELADO' , value: 9 },
  ]

  export const COMPETENCIA: Items = [
    { label: 'MENSAL' , value: 0 },
    { label: 'SEMANAL' , value: 1 },
    { label: 'SEMESTRAL' , value: 2 },
    { label: 'ANUAL' , value: 3 },
  ]

