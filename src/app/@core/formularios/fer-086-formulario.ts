import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE SUB-CATEGORIAS DE PESSOAS',
        rows: [
            [
                { control: 'scpId', label: 'Cód. Sub-Categoria', unfillable: true, disabled: true, type: 'text', size: 2 },
                { control: 'scpNome', label: 'Sub-Categoria', unfillable: true, type: 'text', size: 6 },
                { control: 'button', unfillable: true, placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadsubCategoriaPessoas'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadsubCategoriaPessoas',
                    itemKey: 'ufId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'scpId', title: 'Código' },
                    { identifier: 'scpNome', title: 'Sub-Categoria' },
                ],
            }
        ]
    },
]