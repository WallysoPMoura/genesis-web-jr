/*
import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../../@core/store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [
    {
        title: 'Dados Fiscais - Informações Gerais',
        rows: [
            [
                { control: 'cpId', label: 'Código', type: 'number', disabled: true, validators: [], size: 2 },
                { control: 'cpTipoPessoa', label: 'Pessoa', type: 'select', validators: [], size: 3, items: () => of(ITEMS.PESSOAS) },
                { control: 'cpStatus', label: 'Status', type: 'select', validators: [Validators.required], size: 3, items: () => of(ITEMS.STATUS), default: ITEMS.STATUS[0] },
                { control: 'cpSituacao', label: 'Situação', type: 'select', validators: [Validators.required], size: 3, items: () => of(ITEMS.SITUACAO) },
            ],
            [
                { control: 'cpRazaoSoc', label: 'Razão Social / Nome', type: 'text', validators: [Validators.required], size: 8 },
            ],
            [
                { control: 'cpFantasia', label: 'Fantasia', type: 'text', validators: [], size: 8 },
            ],
            [
                { control: 'cpContatoNome', label: 'Contato', type: 'text', validators: [Validators.required], size: 5 },
                { control: 'cpContatoFone', label: 'Telefone', type: 'mask', validators: [], size: 3, mask: MASK.TELEFONE },
            ],
            [
                { control: 'cpEmail', label: 'E-mail', type: 'text', validators: [Validators.email], size: 6 },
                { control: 'cpSite', label: 'Site', type: 'text', validators: [], size: 4 },
            ],
            [
                {
                    control: 'vendedor', label: 'Vendedor', type: 'search', validators: [], size: 5,
                    fullpath: 'cpIdVendCadpessoasResumido.cpId',
                    endpoint: 'cadpessoasGetPageResumido',
                    primaryKey: 'cpIdVendCadpessoasResumido.cpId',
                    valueKey: 'cpIdVendCadpessoasResumido.cpRazaoSoc',
                    search: { active: true },
                    columns: [
                        { identifier: 'cpId', title: 'Identificador' },
                        { identifier: 'cpRazaoSoc', title: 'Razão Social' },
                    ],
                },
            ],
        ]
    },
    {
        title: 'Informações Fiscais',
        rows: [
            [
                { control: 'cpCnpjOuCpf', label: 'CPF / CNPJ', type: 'mask', validators: [Validators.required], size: 3, mask: MASK.CPF_CNPJ },
                // { control: 'cpSearchCnpj', unfillable: true, placeholder: 'Buscar', type: 'button', size: 1 },
                { control: 'cpSearchCnpj', placeholder: 'Buscar', type: 'button', size: 1 },
                { control: 'cpInscEst', label: 'Inscrição Estadual', type: 'text', validators: [], size: 4 },
                { control: 'cpInscMun', label: 'Inscrição Municipal', type: 'text', validators: [], size: 4 },
            ],
            [
                // cadcrtGetListParaCombobox
                {
                    control: 'crtId', label: 'Regime Tributário', type: 'select', validators: [], size: 4,
                    endpoint: 'cadcrtGetListParaCombobox',
                    items: (store) => store.pipe(select(fromStore.selectDropboxItems('cadcrtGetListParaCombobox'))),
                    fullpath: 'cpIdCrtCadcrtResumido.crtId'
                },
                {
                    control: 'cp_cnae_ou_principal', label: 'CNAE Principal', type: 'search', validators: [], size: 3, fullpath: 'cpIdCnaeCadcnaeResumido.cnaeId',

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
            ],
        ],

    },

    {
        rows: [
            [
                { control: 'cptId', type: 'hidden', size: 2 },
                {
                    control: 'tpId', label: 'Cod Tipo Pessoa', unfillable: true, type: 'search', size: 3,
                    fullpath: 'cptIdTipoCadtpPessoasResumido.tpId',

                    endpoint: 'cadtpPessoasGetPageResumido',
                    primaryKey: 'cptIdTipoCadtpPessoasResumido.tpId',
                    valueKey: 'cptIdTipoCadtpPessoasResumido.tpId',
                    search: { active: true },
                    columns: [
                        { identifier: 'tpId', title: 'Identificador' },
                        { identifier: 'tpNome', title: 'Nome' },
                    ]
                },
                { control: 'tpNome', label: 'Tipo Pessoa', unfillable: true, type: 'text', disabled: true, size: 6, fullpath: 'cptIdTipoCadtpPessoasResumido.tpNome' },
                { control: 'cadpessoasTipos', unfillable: true, placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpessoasTipos'))),
                paginationInfo: (store) => store.pipe(select(fromStore.selectPesquisaTablePagination)),
                loading: () => of(false),
                next: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: 1 })),
                previous: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: -1 })),
                changePageSize: (store, size) => store.dispatch(fromStore.setPesquisaTableSize({ size })),
                updateFilter: (store, filter) => store.dispatch(fromStore.setPesquisaTableFilter({ filter })),

                tableConfig: {
                    collection: 'cadpessoasTipos',
                    itemKey: 'cptId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'cptId', title: 'ID', hidden: true },
                    { identifier: 'tpId', title: 'ID 2' },
                    { identifier: 'tpNome', title: 'Nome' },
                ],

            }
        ]
    },

    {
        title: 'Endereço Fiscal',
        rows: [
            [
                { control: 'cpCep', label: 'CEP', type: 'mask', validators: [], size: 2, mask: MASK.CEP },
                { control: 'cpSearchCep', unfillable: true, placeholder: 'Buscar', type: 'button', size: 1 },
                { control: 'cpEndereco', label: 'Endereço', type: 'text', validators: [], size: 8 },
                { control: 'cpNumero', label: 'Núm.', type: 'text', validators: [], size: 1 },
            ],
            [
                { control: 'cbId', type: 'hidden', size: 2, fullpath: 'cpIdBairroCadbaiResumido.cbId' },
                { control: 'cpBairro', label: 'Bairro', type: 'text', validators: [Validators.required], size: 7, fullpath: 'cpIdBairroCadbaiResumido.cbNome' },
                { control: 'cpCondominio', label: 'Condomínio', type: 'text', validators: [], size: 5 },
            ],
            [
                { control: 'cpComplemento', label: 'Complemento', type: 'text', validators: [], size: 4 },
                { control: 'cpReferencia', label: 'Referência', type: 'text', validators: [], size: 8 },
            ],
            [
                {
                    control: 'lId', label: 'Cód. Cidade', type: 'search', validators: [Validators.required], size: 2, fullpath: 'cpIdVendCadpessoasResumido.cpIdLocCadlocResumido.lId',

                    endpoint: 'cadlocGetPageResumido',
                    primaryKey: 'cpIdVendCadpessoasResumido.cpIdLocCadlocResumido.lId',
                    // valueKey: '',
                    valueKey: 'cpIdVendCadpessoasResumido.cpIdLocCadlocResumido.lId',
                    search: { active: true },
                    columns: [
                        { identifier: 'lId', title: 'Identificador' },
                        { identifier: 'lNome', title: 'Nome' },
                        { identifier: 'lEstado', title: 'Estado' },
                        { identifier: 'lEstadoCadufResumido.ufIdPaisCadpaisResumido.cpNome', title: 'País' },
                    ]
                },
                { control: 'lNome', label: 'Cidade', type: 'text', disabled: true, size: 6, fullpath: 'cpIdVendCadpessoasResumido.cpIdLocCadlocResumido.lNome' },
                { control: 'lEstado', label: 'UF', type: 'text', disabled: true, size: 2, fullpath: 'cpIdVendCadpessoasResumido.cpIdLocCadlocResumido.lEstadoCadufResumido.ufSigla' },
                { control: 'cpNome', label: 'Páis', type: 'text', disabled: true, size: 2, fullpath: 'cpIdVendCadpessoasResumido.cpIdLocCadlocResumido.lEstadoCadufResumido.ufIdPaisCadpaisResumido.cpNome' },
            ],
            [
                {
                    control: 'czId', label: 'Zona', type: 'search', validators: [], size: 2, fullpath: 'cpIdZonaCadzonaResumido.czId',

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
                    control: 'crId', label: 'Região', type: 'search', validators: [], fullpath: 'cpIdRegiaoCadregiaoResumido.crId', size: 2,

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
                    control: 'cqId', label: 'Quadrante', type: 'search', validators: [], fullpath: 'cpIdQuadranteCadquadranteResumido.cqId', size: 2,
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
    }
]
    */
