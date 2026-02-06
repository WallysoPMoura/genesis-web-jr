import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of, map } from "rxjs";

interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}


export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE UF',
        rows: [
            [
                { control: 'ufId', type: 'hidden', size: 2 },
                { control: 'ufSigla', label: 'Sigla', unfillable: true, type: 'text', size: 2 },
                { control: 'ufNomeEstado', label: 'Nome Estado', unfillable: true, type: 'text', size: 6 },
                {
                    control: 'cpId', label: 'País', type: 'select', size: 4,
                    endpoint: 'cadpaisGetListParaCombobox',
                    items: (store) => store.pipe(select(fromStore.selectDropboxItems('cadpaisGetListParaCombobox'))),
                    fullpath: 'ufIdPaisCadpaisResumido.cpId'
                }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(
                    select(fromStore.selectFerramentaTableData('caduf'))/*,
                    map((pageData: any) => pageData?.content || [])*/
                ),
                paginationInfo: (store) => store.pipe(select(fromStore.selectPesquisaTablePagination)),
                loading: () => of(false),
                next: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: 1 })),
                previous: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: -1 })),
                changePageSize: (store, size) => store.dispatch(fromStore.setPesquisaTableSize({ size })),
                updateFilter: (store, filter) => store.dispatch(fromStore.setPesquisaTableFilter({ filter })),
                tableConfig: {
                    collection: 'caduf',
                    itemKey: 'ufId',
                },

                actions: ['edit', 'delete', 'doc'],
                columns: [
                    { identifier: 'ufId', title: 'ID', hidden: true },
                    { identifier: 'ufSigla', title: 'Sigla' },
                    { identifier: 'ufNomeEstado', title: 'Nome' },
                ],
            }
        ]
    },
];
