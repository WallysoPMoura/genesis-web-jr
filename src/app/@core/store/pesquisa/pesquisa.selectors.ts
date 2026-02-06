import { selectPesquisaState } from "./pesquisa.reducers";
import { createSelector } from "@ngrx/store"

export const selectPesquisaTablePageSize = createSelector(
    selectPesquisaState,
    state => state.size
)

export const selectPesquisaTablePage = createSelector(
    selectPesquisaState,
    state => state.page
)

export const selectPesquisaTableData = createSelector(
    selectPesquisaState,
    state => state.data?.content ?? []
)

export const selectPesquisaTablePagination = createSelector(
    selectPesquisaState,
    state => state.data ?? undefined
)

export const selectPesquisaTableEndpoint = createSelector(
    selectPesquisaState,
    state => state.endpoint
)

export const selectPesquisaTableFilter = createSelector(
    selectPesquisaState,
    state => !!state.filter ? state.filter : undefined
)

export const selectPesquisaTableLoading = createSelector(
    selectPesquisaState,
    state => state.loading
)
