import { Action, createFeatureSelector, createReducer } from "@ngrx/store";
import { immerOn } from "ngrx-immer/store";

import * as actions from './pesquisa.actions'
import { Pagination } from "../../intefaces/api/pagination.interface";
import { Filter } from "../../intefaces/filter.interface";

export interface PesquisaState {
    endpoint: string;
    data?: Pagination<any>;
    filter?: Filter
    page: number;
    size: number;
    error?: string;
    loading: boolean;
}

const initialPesquisaState: PesquisaState = {
    endpoint: '',
    page: 0,
    size: 10,
    loading: false
}

const reducer = createReducer(
    initialPesquisaState,

    immerOn(actions.getTableData, (state) => {
        state.data = undefined
        state.loading = true
    }),

    immerOn(actions.getTableDataSuccess, (state, { data }) => {
        state.data = data
        state.loading = false
    }),

    immerOn(actions.getTableDataError, (state, { error }) => {
        state.error = error
        state.loading = false
    }),

    immerOn(actions.setEndpoint, (state, { endpoint }) => {
        state.endpoint = endpoint
        state.data = undefined
    }),

    immerOn(actions.setPesquisaTablePage, (state, { page }) => {
        if (state.page + page < 0) return

        if (state.data?.totalPages && state.page + page >= state.data?.totalPages) return

        state.page += page
    }),

    immerOn(actions.setPesquisaTableSize, (state, { size }) => {
        state.size = size
        state.page = 0
    }),

    immerOn(actions.setPesquisaTableFilter, (state, { filter }) => {
        state.filter = filter
        state.page = 0
    })
)

export const PesquisaReducer = (state: PesquisaState | undefined, action: Action) => reducer(state, action)

export const selectPesquisaState = createFeatureSelector<PesquisaState>('pesquisa')