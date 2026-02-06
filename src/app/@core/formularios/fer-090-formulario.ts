import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE REDE DE CLIENTES',
        rows: [
            [
                { control: 'rpId', label: 'Cod. Rede Clientes', unfillable: true, disabled: true, type: 'number', size: 2 },
                { control: 'rpNome', label: 'Rede de Cliente', unfillable: true, type: 'text', size: 6 },
                { control: 'cadredePessoas', placeholder: 'Adicionar', unfillable: true, type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadredePessoas'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadredePessoas',
                    itemKey: 'rpId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'rpId', title: 'Código' },
                    { identifier: 'rpNome', title: 'Rede de Clientes' },
                ],
            }
        ]
    },
]