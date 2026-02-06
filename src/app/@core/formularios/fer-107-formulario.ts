import { Validators } from "@angular/forms"

import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import * as ITEMS from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../store';

import { of } from "rxjs";

export const FORMULARIO: Array<Card> = [

    {
        title: 'CADASTRO DE CIDADES',
        rows: [
            [
                { control: 'lId', label: 'Cód. Cidade', unfillable: true, disabled: true, type: 'number', size: 2 },
                { control: 'lNome', label: 'Cidade', unfillable: true, type: 'text', size: 8 },
                { control: 'lEstado', label: 'UF', unfillable: true, type: 'text', size: 2 },
            ],
            [
                {
                    control: 'lCodibge', label: 'PORTAL IBGE', type: 'search', unfillable: true, validators: [], size: 2,
                    fullpath: '',
                    endpoint: '',
                    primaryKey: '',
                    valueKey: '',
                    search: { active: true },
                    columns: [
                        { identifier: '', title: 'Código' },
                        { identifier: '', title: 'Nome' },
                    ],
                },
                { control: 'lCodpref', label: 'Código Prefeitura', unfillable: true, type: 'number', size: 2 },
            ],
        ],
    },
    {
        title: 'CADASTRO DE CIDADES',
        rows: [
            [
                { control: '1', label: 'UF SAÍDA', unfillable: true, type: 'text', size: 2 },
                { control: '2', label: 'LOCAL EMBARQUE', unfillable: true, type: 'text', size: 8 },
                { control: 'cadloc', unfillable: true, placeholder: 'Adicionar', type: 'button', size: 2 }
            ],
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadloc'))),
                loading: () => of(false),
                tableConfig: {
                    collection: 'cadloc',
                    itemKey: 'ufId',
                },

                actions: ['edit', 'delete'],
                columns: [
                    { identifier: 'lId', title: 'Código', hidden: true },
                    { identifier: 'lNome', title: 'Cidade' },
                    { identifier: 'lCodibge', title: 'IBGE' },
                    { identifier: 'lCodpref', title: 'Prefeitura' },
                    { identifier: 'lEstado', title: 'UF' },
                ],
            }
        ]
    }
]