import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE CARGOS E FUNÇÕES',
        rows: [
            [
                { control: 'cgId', label: 'Cód. Cargo/Função', unfillable: true, disabled: true, type: 'text', size: 2 },
                { control: 'cgNome', label: 'Cargo/Função', unfillable: true, type: 'text', size: 6 },
                { control: 'button', unfillable: true, placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadcargo'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadcargo',
                    itemKey: 'gpId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'cgId', title: 'Código' },
                    { identifier: 'cgNome', title: 'Cargo/Função' },
                ],
            }
        ]
    },
]