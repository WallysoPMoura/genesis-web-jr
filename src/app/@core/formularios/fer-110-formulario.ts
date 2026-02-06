/*
import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE QUADRANTES',
        rows: [
            [
                { control: 'cqId', label: 'Cód. Quadrante', unfillable: true, disabled: true, type: 'text', size: 2 },
                { control: 'cqNome', label: 'Quadrante', unfillable: true, type: 'text', size: 6 },
                { control: 'cadquadrante', unfillable: true, placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadquadrante'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadquadrante',
                    itemKey: 'cqId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'cqId', title: 'Código' },
                    { identifier: 'cqNome', title: 'Quadrante' },
                ],
            }
        ]
    },
]
    */
