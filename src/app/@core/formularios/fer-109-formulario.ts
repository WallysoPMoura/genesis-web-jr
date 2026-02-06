import { select } from "@ngrx/store"
import { of } from "rxjs"
import { Card } from "src/app/@core/intefaces/fomulario"
import * as fromStore from '../../@core/store';

export const FORMULARIO: Array<Card> = [
    {
        title: 'Cadastro de regiões',
        rows: [
            [
                { control: 'crId', label: 'Cód. Região', unfillable: true, type: 'text', size: 2 },
                { control: 'crNomeRegiao', label: 'Região', unfillable: true, type: 'text', size: 6 },
                { control: 'cadregiao', label: 'Salvar', unfillable: true, type: 'button', size: 2 }
            ]
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadregiao'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadregiao',
                    itemKey: 'crId',
                },
                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'crId', title: 'ID', },
                    { identifier: 'crNomeRegiao', title: 'Região' },
                ],
            }
        ]
    }
]