import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { REDES } from "../items/items"
import { of } from "rxjs"

import { select } from '@ngrx/store';
import * as fromStore from '../../@core/store';

export const FORMULARIO: Array<Card> = [
    {
        title: 'Redes Sociais',
        unfillable: true,
        rows: [
            [
                { control: 'rsId', type: 'hidden', size: 2 },
                { control: 'rsNome', type: 'hidden', size: 2, fullpath: 'rsIdRedeCadredeSocialResumido.rsNome' },

                {
                    control: 'rsId_rede', label: 'Tipo de Rede', type: 'select', validators: [Validators.required], size: 3,
                    fullpath: 'rsIdRedeCadredeSocialResumido.rsId',
                    endpoint: 'cadredeSocialGetListParaCombobox',
                    items: (store) => store.pipe(select(fromStore.selectDropboxItems('cadredeSocialGetListParaCombobox')))
                },
                
                { control: 'rsEndereco', label: 'Endereço da Rede Social', type: 'text', size: 7 },
                { control: 'cadpessoasRedeSocial', placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpessoasRedeSocial'))),
                paginationInfo: (store) => store.pipe(select(fromStore.selectPesquisaTablePagination)),
                loading: () => of(false),
                next: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: 1 })),
                previous: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: -1 })),
                changePageSize: (store, size) => store.dispatch(fromStore.setPesquisaTableSize({ size })),
                updateFilter: (store, filter) => store.dispatch(fromStore.setPesquisaTableFilter({ filter })),
                actions: ['delete', 'edit'],
                tableConfig: {
                    itemKey: 'rsId',
                    collection: 'cadpessoasRedeSocial'
                },
                interpreters: [{ column: 'tipo_rede', type: 'select', items: REDES }],
                columns: [
                    { identifier: 'rsId', title: 'ID do Registro' },
                    { identifier: 'rsId_rede', title: 'ID do Rede', hidden: true },
                    { identifier: 'rsIdRedeCadredeSocialResumido.rsId', title: 'ID do TIPO', hidden: true },
                    { identifier: 'rsIdRedeCadredeSocialResumido.rsNome', title: 'Tipo' },
                    { identifier: 'rsEndereco', title: 'Endereço' },
                ],
            }
        ]
    }
]