import { Cards } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import { of } from "rxjs"

import { select } from '@ngrx/store';
import * as fromStore from '../../@core/store';

export const FORMULARIO: Cards = [
    {
        title: 'Contatos da Pessoa',
        unfillable: true,
        rows: [
            [
                { control: 'cpcId', type: 'hidden', size: 2 },
                { control: 'cpcIdPessoa', type: 'hidden', size: 2 },
                { control: 'cpcNome', label: 'Nome / Contato', type: 'text', size: 7 },
            ],
            [
                { control: 'cpcEmail', label: 'E-mail', type: 'text', size: 5 },
                { control: 'cpcTelefone', label: 'Telefone', type: 'mask', size: 2, mask: MASK.TELEFONE },
                { control: 'cpcCargo', label: 'Cargo / Depto.', type: 'text', size: 3 },
                { control: 'cadpessoasContato', placeholder: 'Adicionar', type: 'button', size: 2 }
            ]
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpessoasContato'))),
                paginationInfo: (store) => store.pipe(select(fromStore.selectPesquisaTablePagination)),
                loading: () => of(false),
                next: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: 1 })),
                previous: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: -1 })),
                changePageSize: (store, size) => store.dispatch(fromStore.setPesquisaTableSize({ size })),
                updateFilter: (store, filter) => store.dispatch(fromStore.setPesquisaTableFilter({ filter })),

                tableConfig: {
                    itemKey: 'cpcId',
                    collection: 'cadpessoasContato'
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'cpcId', title: '', hidden: true },
                    { identifier: 'cpcNome', title: 'Nome' },
                    { identifier: 'cpcTelefone', title: 'Telefone' },
                    { identifier: 'cpcEmail', title: 'Email' },
                    { identifier: 'cpcCargo', title: 'Cargo' },
                ],
            }
        ]
    },
]