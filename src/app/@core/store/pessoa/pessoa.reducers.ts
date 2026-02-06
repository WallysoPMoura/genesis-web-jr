import { createEntityAdapter, EntityAdapter, EntityState } from "@ngrx/entity";
import { Action, createFeatureSelector, createReducer } from "@ngrx/store";
import { immerOn } from "ngrx-immer/store";

import { API_Pessoa } from "../../intefaces/api/pessoas.interface";
import * as actions from './pessoa.actions'
import { ComboItem } from "../../intefaces/api/pessoasList.interface";
import { Filter } from "../../intefaces/filter.interface";
import { Direction } from "../../intefaces/tabela";
import { Pagination } from "../../intefaces/api/pagination.interface";

export interface PessoasState extends EntityState<API_Pessoa> {
    items: Array<ComboItem>;
    pagination?: Pagination<any>;
    filter?: Filter;
    directions: Direction[]
    selectedPessoaId: number | null;
    loading: boolean;
    error: string;
    page: number;
    size: number;
}

export const PessoaAdapter: EntityAdapter<API_Pessoa> = createEntityAdapter<API_Pessoa>({
    selectId: (entity) => entity.cpId || 0
})

const initialPessoaState: PessoasState = PessoaAdapter.getInitialState({
    items: [],
    directions: [],
    selectedPessoaId: null,
    loading: false,
    error: '',
    page: 0,
    size: 10,
})

const reducer = createReducer(
    initialPessoaState,

    immerOn(actions.getPessoas, (state) => {
        state.loading = true
    }),

    immerOn(actions.getPessoasSuccess, (state, { pagination }) => PessoaAdapter.setAll(pagination.content, {
        ...state,
        loading: false,
        // selectedPessoaId: pagination.content[2]?.cpId,
        selectedPessoaId: pagination.content[2]?.cpId,
        pagination: { ...pagination, content: undefined }
    })),

    immerOn(actions.updatePessoasPage, (state, { page }) => {
        if (state.page + page < 0) return

        if (state.pagination?.totalPages && state.page + page >= state.pagination?.totalPages) return

        state.page += page
    }),

    immerOn(actions.updatePessoasPageSize, (state, { size }) => {
        state.size = size
        state.page = 0
    }),

    immerOn(actions.getPessoasError, (state, { error }) => {
        state.loading = false;
        state.error = error
    }),

    immerOn(actions.setSelectedPessoaId, (state, { id }) => {
        state.selectedPessoaId = id
    }),

    immerOn(actions.updatePessoasFilter, (state, { filter }) => {
        state.filter = filter
        state.page = 0
    }),

    immerOn(actions.updatePessoasDirection, (state, { directions }) => {
        state.directions = directions
    }),

    // Combobox
    immerOn(actions.getPessoasCombobox, (state) => {
        state.loading = true
    }),

    immerOn(actions.getPessoasComboboxSuccess, (state, { pessoas }) => {
        state.loading = false
        state.items = pessoas
    }),

    immerOn(actions.getPessoasComboboxError, (state, { error }) => {
        state.loading = false
        state.error = error
    })
)

export const pessoaReducer = (state: PessoasState | undefined, action: Action) => reducer(state, action)

export const selectPessoaState = createFeatureSelector<PessoasState>('pessoas')
