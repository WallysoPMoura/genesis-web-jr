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
        title: 'CADASTRO DE EQUIPE DE VENDAS',
        rows: [
            [
                {
                    control: 'cgId1', label: 'Cód. Equipe', type: 'search', validators: [], size: 2,
                    fullpath: '',
                    endpoint: '',
                    primaryKey: '',
                    valueKey: '',
                    search: { active: true },
                    columns: [
                        { identifier: '', title: 'Código' },
                        { identifier: '', title: 'Nome da Equipe' },
                    ],
                },
                { control: 'cgId2', label: 'Nome da Equipe', unfillable: true, type: 'text', size: 6 },
            ],
            [
                { control: 'cgId3', label: 'Atuação', unfillable: true, type: 'text', size: 6 },
            ],
            [
                {
                    control: 'cgId4', label: 'Cód. Superv./Gerente', type: 'search', validators: [], size: 2,
                    fullpath: '',
                    endpoint: '',
                    primaryKey: '',
                    valueKey: '',
                    search: { active: true },
                    columns: [
                        { identifier: '', title: 'Código' },
                        { identifier: '', title: 'Nome Supervisor / Gerente' },
                    ],
                },
                { control: 'cgId5', label: 'Nome Supervisor / Gerente', unfillable: true, type: 'text', size: 6 },
            ],
            [
                {
                    control: 'cgId6', label: 'Cód. Vendedor', type: 'search', validators: [], size: 2,
                    fullpath: '',
                    endpoint: '',
                    primaryKey: '',
                    valueKey: '',
                    search: { active: true },
                    columns: [
                        { identifier: '', title: 'Código' },
                        { identifier: '', title: 'Nome Vendedor' },
                    ],
                },
                { control: 'cgId7', label: 'Nome Vendedor', unfillable: true, type: 'text', size: 6 },  
                { control: 'button', unfillable: true, placeholder: 'Adicionar', type: 'button', size: 2 }
            ]

        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData(''))),
                loading: () => of(false),
                tableConfig: {
                    collection: '',
                    itemKey: '',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: '', title: 'Nome Equipe' },
                    { identifier: '', title: 'Nome do Supervisor / Gerente' },
                    { identifier: '', title: 'Nome Vendedor' },
                ],
            }
        ]
    },
]