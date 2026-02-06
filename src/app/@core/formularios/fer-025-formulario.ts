import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"

import { select } from '@ngrx/store';
import * as fromStore from '../../@core/store';

import { of } from "rxjs"

export const FORMULARIO: Array<Card> = [
    {
        title: 'Referências Pessoais',
        unfillable: true,
        rows: [
            [
                { control: 'cprpId', label: 'ID Referência pessoal', type: 'hidden', size: 1 },
                { control: 'cprpNome', label: 'Nome', type: 'text', size: 6 },
                { control: 'cprpCelular', label: 'Celular', type: 'mask', size: 2, mask: MASK.TELEFONE },
                { control: 'cprpTelefone', label: 'Fixo', type: 'mask', size: 2, mask: MASK.TELEFONE },
                { control: 'cadpessoasRefpessoal', placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpessoasRefpessoal'))),
                paginationInfo: (store) => store.pipe(select(fromStore.selectPesquisaTablePagination)),
                loading: (store) => of(false),
                next: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: 1 })),
                previous: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: -1 })),
                changePageSize: (store, size) => store.dispatch(fromStore.setPesquisaTableSize({ size })),
                updateFilter: (store, filter) => store.dispatch(fromStore.setPesquisaTableFilter({ filter })),
                tableConfig: {
                    itemKey: 'cprpId',
                    collection: 'cadpessoasRefpessoal'
                },
                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'cprpId', title: 'ID', hidden: true },
                    { identifier: 'cprpNome', title: 'Nome' },
                    { identifier: 'cprpCelular', title: 'Celular' },
                    { identifier: 'cprpTelefone', title: 'Fixo' },
                ],
            }
        ]
    },
    {
        title: 'Referências Bancárias',
        unfillable: true,
        rows: [
            [
                { control: 'prbId', label: 'ID Referência bancária', type: 'hidden', size: 1 },
                { control: 'bNome', label: 'Nome Banco', type: 'hidden', size: 1, fullpath: 'prbIdBancoCadbcoResumido.bNome' },
                {
                    control: 'bId', label: 'Banco', type: 'search', size: 2,
                    endpoint: 'cadbcoGetPageResumido',
                    fullpath: 'prbIdBancoCadbcoResumido.bId',
                    primaryKey: 'prbIdBancoCadbcoResumido.bId',
                    valueKey: 'prbIdBancoCadbcoResumido.bNome',
                    search: { active: true },
                    columns: [
                        { identifier: 'bId', title: 'Identificador' },
                        { identifier: 'bNome', title: 'Nome' },
                        { identifier: 'bSite', title: 'Site' },
                    ]
                },
                { control: 'prbAgencia', label: 'Agência', type: 'text', size: 2 },
                { control: 'prbConta', label: 'Conta', type: 'text', size: 2 },
                { control: 'prbGerente', label: 'Gerente', type: 'text', size: 4 },
                { control: 'prbTelefone', label: 'Telefone', type: 'mask', size: 2, mask: MASK.TELEFONE },
            ],
            [
                { control: 'cadpessoasRefban', placeholder: 'Adicionar', type: 'button', size: 2 }

            ]
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpessoasRefban'))),
                paginationInfo: (store) => store.pipe(select(fromStore.selectPesquisaTablePagination)),
                loading: (store) => of(false),
                next: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: 1 })),
                previous: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: -1 })),
                changePageSize: (store, size) => store.dispatch(fromStore.setPesquisaTableSize({ size })),
                updateFilter: (store, filter) => store.dispatch(fromStore.setPesquisaTableFilter({ filter })),
                actions: ['edit', 'delete'],
                tableConfig: {
                    itemKey: 'prbId',
                    collection: 'cadpessoasRefban'
                },
                columns: [
                    { identifier: 'prbId', title: 'ID Referência', hidden: true },
                    { identifier: 'prbIdBancoCadbcoResumido.bId', title: 'ID Banco', hidden: true },
                    { identifier: 'prbIdBancoCadbcoResumido.bNome', title: 'Banco' },
                    { identifier: 'prbAgencia', title: 'Agência' },
                    { identifier: 'prbConta', title: 'Conta' },
                    { identifier: 'prbGerente', title: 'Gerente' },
                    { identifier: 'prbTelefone', title: 'Telefone' },
                ],
            }
        ]
    },
    {
        title: 'Referências Comerciais',
        unfillable: true,
        rows: [
            [
                { control: 'cprcId', type: "hidden", size: 0 },

                { control: 'cprcNome', label: 'Empresa', type: 'text', size: 4 },
                { control: 'cprcContato', label: 'Contato', type: 'text', size: 4 },
                { control: 'cprcTelefone', label: 'Telefone', type: 'mask', size: 2, mask: MASK.TELEFONE },
                { control: 'cadpessoasRefcom', placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpessoasRefcom'))),
                paginationInfo: (store) => store.pipe(select(fromStore.selectPesquisaTablePagination)),
                loading: (store) => of(false),
                next: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: 1 })),
                previous: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: -1 })),
                changePageSize: (store, size) => store.dispatch(fromStore.setPesquisaTableSize({ size })),
                updateFilter: (store, filter) => store.dispatch(fromStore.setPesquisaTableFilter({ filter })),
                actions: ['edit', 'delete'],
                tableConfig: {
                    itemKey: 'cprcId',
                    collection: 'cadpessoasRefcom'
                },
                columns: [
                    { identifier: 'cprcId', title: 'ID', hidden: true },

                    { identifier: 'cprcNome', title: 'Empresa' },
                    { identifier: 'cprcContato', title: 'Contato' },
                    { identifier: 'cprcTelefone', title: 'Telefone' },
                ],
            }
        ]
    },
]