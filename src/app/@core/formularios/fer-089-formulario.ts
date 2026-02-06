import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE RAMO DE ATIVIDADES DE PESSOAS',
        rows: [
            [
                { control: 'rapId', label: 'Cod. Ramo de Ativ.', unfillable: true, disabled: true, type: 'number', size: 2 },
                { control: 'rapNome', label: 'Ramo de Atividade', unfillable: true, type: 'text', size: 6 },
                { control: 'cadramoAtivPessoas', placeholder: 'Adicionar', unfillable: true, type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadramoAtivPessoas'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadramoAtivPessoas',
                    itemKey: 'rapId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'rapId', title: 'Código' },
                    { identifier: 'rapNome', title: 'Ramo de Atividades' },
                ],
            }
        ]
    },
]