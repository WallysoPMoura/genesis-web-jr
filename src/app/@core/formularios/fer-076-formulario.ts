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
                    control: 'cgId1', label: 'Cód. Cargo/Função', type: 'search', validators: [], size: 2,
                    fullpath: '',
                    endpoint: '',
                    primaryKey: '',
                    valueKey: '',
                    search: { active: true },
                    columns: [
                        { identifier: '', title: 'Cód. Cargo/Função' },
                        { identifier: '', title: 'Descrição do Cargo' },
                    ],
                },     
                { control: 'cgId2', label: 'Descrição do Cargo', unfillable: true, type: 'text', size: 6 },          
            ],
            [
                {
                    control: 'cgId3', label: 'Cód. Superv./Gerente', type: 'search', validators: [], size: 2,
                    fullpath: '',
                    endpoint: '',
                    primaryKey: '',
                    valueKey: '',
                    search: { active: true },
                    columns: [
                        { identifier: '', title: 'Cód. Superv./Gerente' },
                        { identifier: '', title: 'Nome do Supervisor / Gerente' },
                    ],
                },     
                { control: 'cgId4', label: 'Nome do Supervisor / Gerente', unfillable: true, type: 'text', size: 6 },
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
                    { identifier: '', title: 'Cargo/Função' },
                    { identifier: '', title: 'Nome' },
                ],
            }
        ]
    },
]