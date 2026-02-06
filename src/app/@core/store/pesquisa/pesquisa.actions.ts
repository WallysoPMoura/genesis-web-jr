import { createAction, props } from "@ngrx/store"
import { Pagination } from "../../intefaces/api/pagination.interface"
import { Filter } from "../../intefaces/filter.interface"

const ACTION_PREFIX = '[PESQUISA TABLE]'

export const getTableData = createAction(
    `${ACTION_PREFIX} Get table data`,
)

export const getTableDataSuccess = createAction(
    `${ACTION_PREFIX} Get table data success`,
    props<{ data: Pagination<any> }>()
)

export const getTableDataError = createAction(
    `${ACTION_PREFIX} Get table data error`,
    props<{ error: string }>()
)

export const setEndpoint = createAction(
    `${ACTION_PREFIX} Set pesquisa table endpoint`,
    props<{ endpoint: string }>()
)

export const setPesquisaTablePage = createAction(
    `${ACTION_PREFIX} Set pesquisa table page`,
    props<{ page: -1 | 1 }>()
)

export const setPesquisaTableSize = createAction(
    `${ACTION_PREFIX} Set pesquisa table size`,
    props<{ size: number }>()
)

export const setPesquisaTableFilter = createAction(
    `${ACTION_PREFIX} Set pesquisa table filter`,
    props<{ filter: Filter }>()
)