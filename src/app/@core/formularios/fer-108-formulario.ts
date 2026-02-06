import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE ZONAS',
        rows: [
            [
                { control: 'czId', label: 'Cód. Zona', unfillable: true, disabled: true, type: 'text', size: 2 },
                { control: 'czNome', label: 'Zona', unfillable: true, type: 'text', size: 6 },
                { control: 'cadzona', unfillable: true, placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadzona'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadzona',
                    itemKey: 'czId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'czId', title: 'Código' },
                    { identifier: 'czNome', title: 'Zona' },
                ],
            }
        ]
    },
]