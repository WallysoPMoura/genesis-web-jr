import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE BAIRROS',
        rows: [
            [
                { control: 'cbId', label: 'Cód. Bairro', unfillable: true, disabled: true, type: 'text', size: 2 },
                { control: 'cbNome', label: 'Bairro', unfillable: true, type: 'text', size: 6 },
                { control: 'cadbai', unfillable: true, placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadbai'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadbai',
                    itemKey: 'cbId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'cbId', title: 'Código' },
                    { identifier: 'cbNome', title: 'Bairro' },
                ],
            }
        ]
    },
]