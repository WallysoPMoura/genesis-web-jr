import { Card } from "src/app/@core/intefaces/fomulario"
import { TIPOENDERECOS } from "../items/items"
import { Validators } from "@angular/forms"
import { MASK } from "../enums/mask-enum"
import { of } from "rxjs"

import { select } from '@ngrx/store';
import * as fromStore from '../../@core/store';

export const FORMULARIO: Array<Card> = [
    {
        title: 'Cadastro de endereço',
        unfillable: true,
        rows: [
            [
                { control: 'cpeId', type: 'hidden', size: 2 }
            ],
            [
                {
                    control: 'cpeTipoEndereco', label: 'Tipo de Endereço', validators: [Validators.required], type: 'select', size: 3, items: () => of(TIPOENDERECOS)
                }
            ],
            [
                { control: 'cpeCep', label: 'CEP', type: 'mask', validators: [Validators.required], size: 2, mask: MASK.CEP },
                { control: 'cpeSearchCep', unfillable: true, placeholder: 'Buscar', type: 'button', size: 1 },
                { control: 'cpeLogradouro', label: 'Endereço', type: 'text', validators: [Validators.required], size: 8 },
                { control: 'cpeNumero', label: 'Núm.', type: 'number', validators: [Validators.required], size: 1 },
            ],
            [
                { control: 'cbNome', label: 'Bairro', type: 'text', validators: [Validators.required], size: 7, fullpath: 'cpeIdBairrocadbaiResumido.cbNome' },
                { control: 'cpeCondominio', label: 'Condomínio', type: 'text', validators: [Validators.required], size: 5 },
            ],
            [
                { control: 'cpeComplemento', label: 'Complemento', type: 'text', validators: [Validators.required], size: 4 },
                { control: 'cpeReferencia', label: 'Referência', type: 'text', size: 8 },
            ],
            [
                {
                    control: 'lId', label: 'Cód. Cidade', type: 'search', size: 2,
                    fullpath: 'cpeIdLocCadlocResumido.lId',
                    endpoint: 'cadlocGetPageResumido',
                    primaryKey: 'cpeIdLocCadlocResumido.lId',
                    valueKey: 'cpeIdLocCadlocResumido.lId',
                    search: { active: true },
                    columns: [
                        { identifier: 'lId', title: 'Identificador' },
                        { identifier: 'lNome', title: 'Nome' },
                        { identifier: 'lEstado', title: 'Estado' },
                        { identifier: 'lEstadoCadufResumido.ufIdPaisCadpaisResumido.cpNome', title: 'País' },
                    ]
                },
                { control: 'lNome', label: 'Cidade', type: 'text', disabled: true, size: 6, fullpath: 'cpeIdLocCadlocResumido.lNome' },
                { control: 'lEstado', label: 'UF', type: 'text', disabled: true, size: 2, fullpath: 'cpeIdLocCadlocResumido.lEstado' },
                { control: 'cpNome', label: 'Páis', type: 'text', disabled: true, size: 2, fullpath: 'cpeIdLocCadlocResumido.lEstadoCadufResumido.ufIdPaisCadpaisResumido.cpNome' },
            ],
            [
                {
                    control: 'czId', label: 'Zona', type: 'search', size: 2, fullpath: 'cpeIdZonaCadzonaResumido.czId',

                    endpoint: 'cadzonaGetPageResumido',
                    primaryKey: 'cpeIdZonaCadzonaResumido.czId',
                    valueKey: 'cpeIdZonaCadzonaResumido.czNome',
                    search: { active: true },
                    columns: [
                        { identifier: 'czId', title: 'Identificador' },
                        { identifier: 'czNome', title: 'Nome' },
                    ]
                },
                {
                    control: 'crId', label: 'Região', type: 'search', fullpath: 'cpeIdRegiaoCadregiaoResumido.crId', size: 2,

                    endpoint: 'cadregiaoGetPageResumido',
                    primaryKey: 'cpeIdRegiaoCadregiaoResumido.crId',
                    valueKey: 'cpeIdRegiaoCadregiaoResumido.crNomeRegiao',
                    search: { active: true },
                    columns: [
                        { identifier: 'crId', title: 'Identificador' },
                        { identifier: 'crNomeRegiao', title: 'Nome' },
                    ]
                },
                {
                    control: 'cqId', label: 'Quadrante', type: 'search', fullpath: 'cpIdQuadranteCadquadranteResumido.cqId', size: 2,
                    endpoint: 'cadquadranteGetPageResumido',
                    primaryKey: 'cpIdQuadranteCadquadranteResumido.cqId',
                    valueKey: 'cpIdQuadranteCadquadranteResumido.cqNome',
                    search: { active: true },
                    columns: [
                        { identifier: 'cqId', title: 'Identificador' },
                        { identifier: 'cqNome', title: 'Nome' },
                    ]
                },
            ],
            [
                { control: 'cpeEmail', label: 'E-mail', type: 'text', size: 6 },
                { control: 'cpeSite', label: 'Site', type: 'text', size: 4 },
                { control: 'cadpessoasEnderecos', placeholder: 'Adicionar', type: 'button', size: 2 }
            ]
        ],
        tables: [
            {
                observable: (store) => store.pipe(select(fromStore.selectFerramentaTableData('cadpessoasEnderecos'))),
                paginationInfo: (store) => store.pipe(select(fromStore.selectPesquisaTablePagination)),
                loading: () => of(false),
                next: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: 1 })),
                previous: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: -1 })),
                changePageSize: (store, size) => store.dispatch(fromStore.setPesquisaTableSize({ size })),
                updateFilter: (store, filter) => store.dispatch(fromStore.setPesquisaTableFilter({ filter })),

                tableConfig: {
                    collection: 'cadpessoasEnderecos',
                    itemKey: 'cpeId',
                },

                actions: ['edit', 'delete'],
                interpreters: [{ column: 'cpeTipoEndereco', type: 'select', items: TIPOENDERECOS }],
                columns: [
                    { identifier: 'cpeId', hidden: true, title: '' },
                    { identifier: 'cpeEmail', hidden: true, title: '' },
                    { identifier: 'cpeSite', hidden: true, title: '' },
                    { identifier: 'cpeCep', hidden: true, title: '' },
                    { identifier: 'cpeNumero', hidden: true, title: '' },
                    { identifier: 'cpeComplemento', hidden: true, title: '' },
                    { identifier: 'cpeCondominio', hidden: true, title: '' },
                    { identifier: 'cpeReferencia', hidden: true, title: '' },
                    { identifier: 'cpeIdZonaCadzonaResumido.czId', hidden: true, title: '' },
                    { identifier: 'cpeIdRegiaoCadregiaoResumido.crId', hidden: true, title: '' },

                    { identifier: 'cpeTipoEndereco', title: 'Tipo' },
                    { identifier: 'cpeLogradouro', title: 'Endereço' },
                    { identifier: 'cpeIdBairrocadbaiResumido.cbNome', title: 'Bairro' },
                    { identifier: 'cpeIdLocCadlocResumido.lNome', title: 'Cidade' },
                    { identifier: 'cpeIdLocCadlocResumido.lEstado', title: 'UF' },
                    { identifier: 'cpeIdLocCadlocResumido.lId', hidden: true, title: '' }
                ],
            }
        ]
    },
]