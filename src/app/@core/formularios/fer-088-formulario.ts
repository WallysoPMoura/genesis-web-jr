import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE SUB-GRUPOS DE PESSOAS',
        rows: [
            [
                { control: 'sgpId', label: 'Cod. Subgrupo', unfillable: true, disabled: true, type: 'number', size: 2 },
                { control: 'sgpNome', label: 'Sub-Grupo', unfillable: true, type: 'text', size: 6 },
                { control: 'button', placeholder: 'Adicionar', unfillable: true, type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpais'))),
                loading: () => of(false),
                tableConfig: {
                    collection: '',
                    itemKey: 'sgpId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'sgpId', title: 'Código' },
                    { identifier: 'sgpNome', title: 'Sub-Grupo' },
                ],
            }
        ]
    },
]