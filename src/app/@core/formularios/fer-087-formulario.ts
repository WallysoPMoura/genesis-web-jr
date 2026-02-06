import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE GRUPOS DE PESSOAS',
        rows: [
            [
                { control: 'gpId', label: 'Cód. Grupo', unfillable: true, disabled: true, type: 'text', size: 2 },
                { control: 'gpNome', label: 'Grupo', unfillable: true, type: 'text', size: 6 },
                { control: 'button', unfillable: true, placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadgruPessoas'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadgruPessoas',
                    itemKey: 'gpId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'gpId', title: 'Código' },
                    { identifier: 'gpNome', title: 'Grupos' },
                ],
            }
        ]
    },
]