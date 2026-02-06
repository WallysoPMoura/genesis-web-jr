import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [
    // FALTA ENDPOINT
    {
        title: 'CADASTRO DE DEPARTAMENTOS DA EMPRESA',
        rows: [
            [
                { control: 'cpId', label: 'Cod. Departamento', disabled: true, type: 'number', size: 2 },
                { control: 'cpNome', label: 'Departamento', type: 'text', size: 6 },
                { control: 'button', placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpais'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadpais',
                    itemKey: 'cpId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'cpId', title: 'Código' },
                    { identifier: 'cpNome', title: 'Departamento' },
                ],
            }
        ]
    },
]