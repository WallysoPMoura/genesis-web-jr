import { Card } from "src/app/@core/intefaces/fomulario"
import { LICENCAS } from "../items/items"
import { of } from "rxjs"

import { select } from '@ngrx/store';
import * as fromStore from '../../@core/store';

export const FORMULARIO: Array<Card> = [
    {
        title: 'Licenças',
        unfillable: true,
        rows: [
            [
                { control: 'cplId', type: "hidden", size: 0 },

                { control: 'lcExpedidor', type: 'hidden', size: 0, fullpath: 'cplIdLicencacadlicencasResumido.lcExpedidor' },

                {
                    control: 'lcId', label: 'Orgão Expedidor', type: 'select', size: 3,
                    endpoint: 'cadlicencasGetListParaCombobox',
                    items: (store) => store.pipe(select(fromStore.selectDropboxItems('cadlicencasGetListParaCombobox'))),
                    fullpath: 'cplIdLicencacadlicencasResumido.lcId' 
                },
                { control: 'lcTipo', label: 'Tipo Licença', type: 'text', size: 3, fullpath: 'cplIdLicencacadlicencasResumido.lcTipo' },

                { control: 'cplNome', label: 'Nome', type: 'text', size: 2 },
                { control: 'cplNumLicencas', label: 'Número', type: 'text', size: 2 },
                { control: 'cplDtvcto', label: 'Vencimento', type: 'date', size: 2 },
            ],
            [
                { control: 'cadpessoasLicencas', placeholder: 'Adicionar', type: 'button', size: 2 }
            ]
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpessoasLicencas'))),
                paginationInfo: (store) => store.pipe(select(fromStore.selectPesquisaTablePagination)),
                loading: () => of(false),
                next: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: 1 })),
                previous: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: -1 })),
                changePageSize: (store, size) => store.dispatch(fromStore.setPesquisaTableSize({ size })),
                updateFilter: (store, filter) => store.dispatch(fromStore.setPesquisaTableFilter({ filter })),
                actions: ['delete', 'edit'],
                tableConfig: {
                    itemKey: 'cplId',
                    collection: 'cadpessoasLicencas',
                },
                interpreters: [
                    { column: 'cplIdLicencacadlicencasResumido.lcExpedidor', type: 'select', items: LICENCAS },
                    { column: 'cplDtvcto', type: 'date', format: 'DD/MM/yyyy' },
                ],
                columns: [
                    { identifier: 'cplId', hidden: true, title: '' },

                    { identifier: 'cplIdLicencacadlicencasResumido.lcId', title: 'ID' },
                    { identifier: 'cplIdLicencacadlicencasResumido.lcExpedidor', title: 'Orgão' },
                    { identifier: 'cplIdLicencacadlicencasResumido.lcTipo', title: 'Tipo Licença' },

                    { identifier: 'cplNome', title: 'Nome' },
                    { identifier: 'cplNumLicencas', title: 'Número' },
                    { identifier: 'cplDtvcto', title: 'Vencimento' },
                ],
            }
        ]
    }
]