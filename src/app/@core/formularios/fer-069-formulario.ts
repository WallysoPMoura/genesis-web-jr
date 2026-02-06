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
        title: 'CADASTRO DE SUPERVISORES / GERENTES',
        rows: [
            [
                {
                    control: 'cgId1', label: 'Cód. Departamento', type: 'search', validators: [], size: 2,
                    fullpath: '',
                    endpoint: '',
                    primaryKey: '',
                    valueKey: '',
                    search: { active: true },
                    columns: [
                        { identifier: '', title: 'Cód. Departamento' },
                        { identifier: '', title: 'Departamento' },
                    ],
                },     
                { control: 'cgId2', label: 'Departamento', unfillable: true, type: 'text', size: 6 },          
            ],
            [
                {
                    control: 'cgId3', label: 'Cód. Setor', type: 'search', validators: [], size: 2,
                    fullpath: '',
                    endpoint: '',
                    primaryKey: '',
                    valueKey: '',
                    search: { active: true },
                    columns: [
                        { identifier: '', title: 'Cód. Setor' },
                        { identifier: '', title: 'Setor' },
                    ],
                },     
                { control: 'cgId4', label: 'Setor', unfillable: true, type: 'text', size: 6 },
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
                    { identifier: '', title: 'Código' },
                    { identifier: '', title: 'Setores' },
                ],
            }
        ]
    },
]