import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE CATEGORIAS DE PESSOAS',
        rows: [
            [
                { control: 'ctpId', label: 'Cód. Categoria', unfillable: true, disabled: true, type: 'text', size: 2 },
                { control: 'ctpNome', label: 'Categoria', unfillable: true, type: 'text', size: 6 },
                { control: 'button', unfillable: true, placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadcategoriaPessoas'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadcategoriaPessoas',
                    itemKey: 'ctpId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'ctpId', title: 'Código' },
                    { identifier: 'ctpNome', title: 'Categoria' },
                ],
            }
        ]
    },
]