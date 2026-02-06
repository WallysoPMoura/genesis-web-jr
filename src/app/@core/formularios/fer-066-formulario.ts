import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'INFORMAÇÕES GERAIS DA EMPRESA',
        rows: [
            [
                { control: 'empId', label: 'Cód.Empresa', type: 'number', disabled: true, validators: [], size: 2 },
                { control: 'empRazaoSoc', label: 'Razão Social / Nome', type: 'text', validators: [Validators.required], size: 8 },
                { control: 'empFantasia', label: 'Fantasia', type: 'text', validators: [Validators.required], size: 10 },
            ],
            [
                { control: 'empEmail', label: 'E-mail', type: 'text', validators: [Validators.email], size: 6 },
                { control: 'empTeleone', label: 'Telefone', type: 'mask', validators: [], size: 3, mask: MASK.TELEFONE },
                { control: 'empWhatsapp', label: 'WhatsApp', type: 'mask', validators: [], size: 3, mask: MASK.TELEFONE },
            ],
            [
                { control: 'empRedeSocial', label: 'Rede Social', type: 'text', validators: [], size: 6 },
            ],
            [
                { control: 'empSite', label: 'Site', type: 'text', validators: [], size: 6 },
            ],
        ]
    },
    {
        title: 'RESPONSABILIDADE SOCIAL',
        rows: [
            [
                { control: 'empPresidenteNome', label: 'Presidente', type: 'text', validators: [], size: 6 },
                { control: 'empPresidenteFone', label: 'Telefone', type: 'mask', validators: [], size: 3, mask: MASK.TELEFONE },
            ],
            [
                { control: 'empDiretorFuncaoNome', label: 'Diretor / Função', type: 'text', validators: [], size: 6 },
                { control: 'empDiretorFuncaoFone', label: 'Telefone', type: 'mask', validators: [], size: 3, mask: MASK.TELEFONE },
            ],
            [
                { control: 'empRespTecnicoNome', label: 'Responsável Técnico', type: 'text', validators: [], size: 6 },
                { control: 'empRespTecnicoCrf', label: 'CRF', type: 'number', validators: [], size: 3 },
            ],
            [
                { control: 'empRespTecnicoFuncao', label: 'Função', type: 'text', validators: [], size: 6 },
                { control: 'empRespTecnicoCpf', label: 'CPF', type: 'mask', validators: [], size: 3, mask: MASK.CPF },
            ],
        ]
    },
    {
        title: 'Informações Fiscais',
        rows: [
            [
                { control: 'empCnpj', label: 'CPF / CNPJ', type: 'mask', validators: [Validators.required], size: 3, mask: MASK.CPF_CNPJ },
                { control: 'cpSearchCnpj', placeholder: 'Buscar', type: 'button', size: 1 },
                { control: 'empInscest', label: 'Inscrição Estadual', type: 'text', validators: [Validators.required], size: 4 },
                { control: 'empInscmun', label: 'Inscrição Municipal', type: 'text', validators: [], size: 4 },
            ],
            [

                {
                    control: 'empCrt', label: 'Regime Tributário', type: 'select', validators: [Validators.required], size: 4,
                    endpoint: 'cadcrtGetListParaCombobox',
                    items: (store) => store.pipe(select(fromStore.selectDropboxItems('cadcrtGetListParaCombobox'))),
                },
                {
                    control: 'empCnaePrincipal', label: 'CNAE Principal', type: 'search', validators: [], size: 3,

                    endpoint: 'cadcnaeGetPageResumido',
                    primaryKey: 'cpIdCnaeCadcnaeResumido.cnaeId',
                    valueKey: 'cpIdCnaeCadcnaeResumido.cnaeNome',
                    search: { active: true },
                    columns: [
                        { identifier: 'cnaeId', title: 'Identificador' },
                        { identifier: 'cnaeCodcnae', title: 'Cod Cnae' },
                        { identifier: 'cnaeNome', title: 'Cnae Nome' },
                        { identifier: 'cnaeCodservPrinc', title: 'Cod Servico Principal' },
                    ]
                },
                { control: 'empSuframa', label: 'Suframa', type: 'text', validators: [], size: 4 },
            ],
            [
                { control: 'empAtivPreponderante', label: 'Atividade Prepodenrante', type: 'text', validators: [], size: 8 },
                { control: 'empNatJuridica', label: 'Natureza Pessoa JurÍdica', type: 'text', validators: [], size: 4 },
            ],
            [
                { control: 'empCodServPrestado', label: 'Código Serviço Prestado', type: 'number', validators: [], size: 3 },
                { control: 'empJuceg', label: 'Num. JUCEG', type: 'number', validators: [], size: 3 },
                { control: 'empIncCultaral', label: 'Incentivador Cultura',  type: 'select', validators: [], size: 3, items: () => of(ITEMS.YES_NO), default: ITEMS.YES_NO[1]},
                { control: 'empRegistroGeral', label: 'Registro Geral', type: 'number',  validators: [], size: 3 },
            ],
            [
                { control: 'empCertRegularidade', label: 'Cert. Regularidade', type: 'number', validators: [], size: 3 },
                { control: 'empAlvaraFunc', label: 'Alvará Funcionamento', type: 'number',  validators: [], size: 3 },
                { control: 'empAutorizacaoFunc', label: 'Autorização Funcionamento', type: 'number',  validators: [], size: 3 },
                { control: 'empAutEspecial', label: 'Autorização Especial', type: 'number',  validators: [], size: 3 },
            ]
        ],
    },
    {
        title: 'Endereço Fiscal',
        rows: [
            [
                { control: 'empCep', label: 'CEP', type: 'mask', validators: [Validators.required], size: 2, mask: MASK.CEP },
                { control: 'cpSearchCep', unfillable: true, placeholder: 'Buscar', type: 'button', size: 1 },
                { control: 'empEndereco', label: 'Endereço', type: 'text', validators: [Validators.required], size: 8 },
                { control: 'empNumero', label: 'Núm.', type: 'text', validators: [], size: 1 },
            ],
            [
                {
                  control: 'empBairro', label: 'Bairro', type: 'search', validators: [Validators.required], size: 7,

                  endpoint: 'cadbaiGetPageResumido',
                  primaryKey: 'cadbaiGetPageResumido.cbNome',
                  // valueKey: '',
                  valueKey: 'cadbaiGetPageResumido.cbNome',
                  search: { active: true },
                  columns: [
                      { identifier: 'cbId', title: 'Identificador' },
                      { identifier: 'cbNome', title: 'Nome' },
                  ]
              },
                { control: 'empCondominio', label: 'Condomínio', type: 'text', validators: [], size: 5 },
            ],
            [
                { control: 'empComplemento', label: 'Complemento', type: 'text', validators: [], size: 4 },
                { control: 'empEnderecoRefer', label: 'Referência', type: 'text', validators: [], size: 8 },
            ],
            [
                {
                    control: 'empCodLoc', label: 'Cód. Cidade', type: 'search', validators: [Validators.required], size: 2,

                    endpoint: 'cadlocGetPageResumido',
                    primaryKey: 'cpIdVendCadpessoasResumido.cpIdLocCadlocResumido.lId',
                    // valueKey: '',
                    valueKey: 'cpIdVendCadpessoasResumido.cpIdLocCadlocResumido.lId',
                    search: { active: true },
                    columns: [
                        { identifier: 'lId', title: 'Identificador' },
                        { identifier: 'lNome', title: 'Nome' },
                        { identifier: 'lEstado', title: 'Estado' },
                        { identifier: 'lEstadoCadufResumido.ufIdPaisCadpaisResumido.1', title: 'País' },
                    ]
                },
                {
                  control: 'lNome', label: 'Cidade', type: 'search',validators:[Validators.required], size: 6,
                  endpoint: 'cadlocGetPageResumido',
                  primaryKey:'lId',
                  valueKey:'lNome',
                  search: { active: true },
                  columns:[
                    { identifier: 'lId', title: 'Identificador' },
                    { identifier: 'lNome', title: 'Nome' },
                  ]

                },
                {
                  control: 'lEstado', label: 'UF', type: 'search',validators:[Validators.required], size: 2,
                  endpoint: 'cadufGetPageResumido',
                  primaryKey:'ufId',
                  valueKey:'ufNomeEstado',
                  search: { active: true },
                  columns:[
                    { identifier: 'ufId', title: 'Identificador' },
                    { identifier: 'ufNomeEstado', title: 'Nome' },
                  ]

                },

            ],
            [
                {
                    control: 'empZona', label: 'Zona', type: 'search', validators: [], size: 2,

                    endpoint: 'cadzonaGetPageResumido',
                    primaryKey: 'cpIdZonaCadzonaResumido.czId',
                    // valueKey: '',
                    valueKey: 'cpIdZonaCadzonaResumido.czNome',
                    search: { active: true },
                    columns: [
                        { identifier: 'czId', title: 'Identificador' },
                        { identifier: 'czNome', title: 'Nome' },
                    ]
                },
                {
                    control: 'empRegiao', label: 'Região', type: 'search', validators: [],size:2,

                    endpoint: 'cadregiaoGetPageResumido',
                    primaryKey: 'cpIdRegiaoCadregiaoResumido.crId',
                    // valueKey: '',
                    valueKey: 'cpIdRegiaoCadregiaoResumido.crNomeRegiao',
                    search: { active: true },
                    columns: [
                        { identifier: 'crId', title: 'Identificador' },
                        { identifier: 'crNomeRegiao', title: 'Nome' },
                    ]
                },
                {
                    control: 'empQuadrante', label: 'Quadrante', type: 'search', validators: [],size: 2,
                    endpoint: 'cadquadranteGetPageResumido',
                    primaryKey: 'cpIdQuadranteCadquadranteResumido.cqId',
                    // valueKey: '',
                    valueKey: 'cpIdQuadranteCadquadranteResumido.cqNome',
                    search: { active: true },
                    columns: [
                        { identifier: 'cqId', title: 'Identificador' },
                        { identifier: 'cqNome', title: 'Nome' },
                    ]
                },
            ],
        ]
    },
    {
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('empresa'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'empresa',
                    itemKey: 'empId',
                },

                actions: ['edit', 'delete'],
                columns: [
                  { identifier: 'empId', title: 'Código'},
                  { identifier: 'empRazaoSoc', title: 'Razão Social'},
                  { identifier: 'empFantasia', title: 'Fantasia', hidden: true },
                  { identifier: 'empEmail', title: 'E-mail', hidden: true },
                  { identifier: 'empTelefone', title: 'Telefone', hidden: true },
                  { identifier: 'empWhatsapp', title: 'WhatsApp', hidden: true },
                  { identifier: 'empRedeSocial', title: 'Rede Social', hidden: true },
                  { identifier: 'empSite', title: 'Site', hidden: true },
                  { identifier: 'empPresidenteNome', title: 'Presidente', hidden: true },
                  { identifier: 'empPresidenteFone', title: 'Telefone Presidente', hidden: true },
                  { identifier: 'empDiretorFuncaoNome', title: 'Diretor / Função', hidden: true },
                  { identifier: 'empDiretorFuncaoFone', title: 'Telefone Diretor', hidden: true },
                  { identifier: 'empRespTecnicoNome', title: 'Responsável Técnico', hidden: true },
                  { identifier: 'empRespTecnicoCrf', title: 'CRF', hidden: true },
                  { identifier: 'empRespTecnicoFuncao', title: 'Função Técnico', hidden: true },
                  { identifier: 'empRespTecnicoCpf', title: 'CPF Técnico', hidden: true },
                  { identifier: 'empCnpj', title: 'CNPJ / CPF', hidden: true },
                  { identifier: 'empInscest', title: 'Inscrição Estadual', hidden: true },
                  { identifier: 'empInscmun', title: 'Inscrição Municipal', hidden: true },
                  { identifier: 'empCrt', title: 'Regime Tributário', hidden: true },
                  { identifier: 'empCnaePrincipal', title: 'CNAE Principal', hidden: true },
                  { identifier: 'empSuframa', title: 'Suframa', hidden: true },
                  { identifier: 'empAtivPreponderante', title: 'Atividade Preponderante', hidden: true },
                  { identifier: 'empNatJuridica', title: 'Natureza Jurídica', hidden: true },
                  { identifier: 'empCodServPrestado', title: 'Código Serviço Prestado', hidden: true },
                  { identifier: 'empJuceg', title: 'Num. JUCEG', hidden: true },
                  { identifier: 'empIncCultaral', title: 'Incentivador Cultural', hidden: true },
                  { identifier: 'empRegistroGeral', title: 'Registro Geral', hidden: true },
                  { identifier: 'empCertRegularidade', title: 'Cert. Regularidade', hidden: true },
                  { identifier: 'empAlvaraFunc', title: 'Alvará Funcionamento', hidden: true },
                  { identifier: 'empAutorizacaoFunc', title: 'Autorização Funcionamento', hidden: true },
                  { identifier: 'empAutEspecial', title: 'Autorização Especial', hidden: true },
                  { identifier: 'empCep', title: 'CEP', hidden: true },
                  { identifier: 'empNumero', title: 'Número', hidden: true },
                  { identifier: 'empEndereco', title: 'Endereço', hidden: true },
                  { identifier: 'empBairro', title: 'Bairro', hidden: true },
                  { identifier: 'empCondominio', title: 'Condomínio', hidden: true },
                  { identifier: 'empComplemento', title: 'Complemento', hidden: true },
                  { identifier: 'empEnderecoRefer', title: 'Referência', hidden: true },
                  { identifier: 'empCodLoc', title: 'Código Cidade', hidden: true },
                  { identifier: 'lNome', title: 'Cidade', hidden: true },
                  { identifier: 'lEstado', title: 'UF', hidden: true },
                  { identifier: 'empZona', title: 'Zona', hidden: true },
                  { identifier: 'empRegiao', title: 'Região', hidden: true },
                  { identifier: 'empQuadrante', title: 'Quadrante', hidden: true }
                ]


            }
        ]
    }
]

