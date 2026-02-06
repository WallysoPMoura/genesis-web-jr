import { Card } from "src/app/@core/intefaces/fomulario"

import { select } from '@ngrx/store';
import * as fromStore from '../../@core/store';
import { of } from "rxjs";


export const FORMULARIO: Array<Card> = [
    {
        title: 'Documentos/Imagens',
        rows: [
            [
                { control: 'cpdId', label: 'ID', type: 'hidden', size: 1 },
                { control: 'cpdNome', placeholder: 'Importar', type: 'hidden', size: 1 },
                { control: 'cpdUrl', placeholder: 'fileUrl', type: 'hidden', size: 1 },
                { control: 'cpdFormato', placeholder: 'cpdFormato', type: 'hidden', size: 1 },

                { control: 'cpdObs', label: 'Nome do Documento / Imagem', type: 'text', size: 4 },
                { control: 'cp_file', label: 'Arquivo', type: 'file', size: 6 },

                { control: 'cadpessoasDoc', placeholder: 'Adicionar', type: 'button', size: 2 }
            ]
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpessoasDoc'))),
                paginationInfo: (store) => store.pipe(select(fromStore.selectPesquisaTablePagination)),
                loading: (store) => of(false),
                next: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: 1 })),
                previous: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: -1 })),
                changePageSize: (store, size) => store.dispatch(fromStore.setPesquisaTableSize({ size })),
                updateFilter: (store, filter) => store.dispatch(fromStore.setPesquisaTableFilter({ filter })),
                tableConfig: {
                    itemKey: 'cpdId',
                    collection: 'cadpessoasDoc'
                },
                interpreters: [
                    { column: 'cpdFormato', type: 'file' },
                ],
                actions: ['view', 'delete'],
                columns: [
                    { identifier: 'cpdId', title: 'ID', hidden: true },
                    { identifier: 'cpdUrl', title: 'url', hidden: true },
                    { identifier: 'cp_file', title: '', hidden: true },
                    
                    { identifier: 'cpdObs', title: 'Nome do Documento / Imagem' },
                    { identifier: 'cpdNome', title: 'Tipo', hidden: true },
                    { identifier: 'cpdFormato', title: 'Tipo' },
                ],
            }
        ]
    }
]