import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"
import { ASSINATURAS } from "../items/items"

import { select } from '@ngrx/store';
import * as fromStore from '../../@core/store';

import { of } from "rxjs"

export const FORMULARIO: Array<Card> = [
    {
        title: 'Dados da Sociedade',
        unfillable: true,
        rows: [
            [
                { control: 'cpsId', type: 'hidden', size: 2 },
                { control: 'cpsNome', label: 'Nome do Sócio', type: 'text', size: 8 },
            ],
            [
                { control: 'cpsEmail', label: 'E-mail', type: 'text', size: 8 },
                { control: 'cpsTelefone', label: 'Telefone', type: 'mask', size: 2, mask: MASK.TELEFONE },
            ],
            [
                {
                    control: 'cgId', label: 'Cargo', type: 'search', size: 2,
                    fullpath: 'cpsIdCargoCadcargoResumido.cgId',
                    endpoint: 'cadcargoGetPageResumido',
                    primaryKey: 'cpsIdCargoCadcargoResumido.cgId',
                    valueKey: 'cpsIdCargoCadcargoResumido.cgId',
                    search: { active: true },
                    columns: [
                        { identifier: 'cgId', title: 'Identificador' },
                        { identifier: 'cgNome', title: 'Cargo' },
                    ],

                },
                { control: 'cgNome', label: 'Cargo', type: 'text', size: 5, disabled: true, fullpath: 'cpsIdCargoCadcargoResumido.cgNome' },
                { control: 'cpsAssinaConjunto', label: 'Assinatura Conjunta', type: 'select', size: 3, items: () => of(ASSINATURAS) },
                { control: 'cadpessoasSocios', placeholder: 'Adicionar', type: 'button', size: 2 },
            ]
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpessoasSocios'))),
                loading: () => of(false),
                tableConfig: {
                    itemKey: 'cpsId',
                    collection: 'cadpessoasSocios'
                },
                interpreters: [
                    { column: 'cpsAssinaConjunto', type: 'select', items: ASSINATURAS },
                ],
                actions: ['delete', 'edit'],
                columns: [
                    { identifier: 'cpsId', title: 'ID do registro', hidden: true },
                    { identifier: 'cpsNome', title: 'Nome do Sócio' },
                    { identifier: 'cpsEmail', title: 'E-mail' },
                    { identifier: 'cpsIdCargoCadcargoResumido.cgNome', title: 'Cargo' },
                    { identifier: 'cpsIdCargoCadcargoResumido.cgId', title: 'Cod Cargo', hidden: true },
                    { identifier: 'cpsTelefone', title: 'Telefone' },
                    { identifier: 'cpsAssinaConjunto', title: 'Assinatura Conjunta' },
                ],
            }
        ]
    },
]