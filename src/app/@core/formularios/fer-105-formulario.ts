import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../../@core/store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE PAÍSES',
        rows: [
            [
                { control: 'cpId', label: 'Cod. País', unfillable: true, disabled: true, type: 'number', size: 2 },
                { control: 'cpNome', label: 'Nome País', unfillable: true, type: 'text', size: 6 },
                { control: 'cadpais', placeholder: 'Adicionar', unfillable: true, type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpa'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadp',
                    itemKey: 'cpId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'cpId', title: 'Cód. País' },
                    { identifier: 'cpNome', title: 'Nome país' },
                ],
            }
        ]
    },
]