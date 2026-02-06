import { API_Pessoa } from "../../intefaces/api/pessoas.interface"
import { createAction, props } from "@ngrx/store"
import { ComboItem } from "../../intefaces/api/pessoasList.interface"
import { Filter } from "../../intefaces/filter.interface"
import { Direction } from "../../intefaces/tabela"
import { Pagination, PaginationRequest } from "../../intefaces/api/pagination.interface"

const ACTION_PREFIX = '[Pessoas]'

export const getPessoas = createAction(
    `${ACTION_PREFIX} Get pessoas`,
)

export const updatePessoasPage = createAction(
    `${ACTION_PREFIX} Update pessoas page`,
    props<{ page: -1 | 1 }>()
)

export const updatePessoasPageSize = createAction(
    `${ACTION_PREFIX} Update pessoas page size`,
    props<{ size: number }>()
)

export const getPessoasSuccess = createAction(
    `${ACTION_PREFIX} Get pessoas success`,
    props<{ pagination: Pagination<API_Pessoa> }>()
)

export const getPessoasError = createAction(
    `${ACTION_PREFIX} Get pessoas Error`,
    props<{ error: string }>()
)

export const setSelectedPessoaId = createAction(
    `${ACTION_PREFIX} Set selected pessoa`,
    props<{ id: number | null }>()
)

export const getPessoasCombobox = createAction(
    `${ACTION_PREFIX} Get pessoas combobox`,
)

export const getPessoasComboboxSuccess = createAction(
    `${ACTION_PREFIX} Get pessoas combobox success`,
    props<{ pessoas: Array<ComboItem> }>()
)

export const getPessoasComboboxError = createAction(
    `${ACTION_PREFIX} Get pessoas combobox error`,
    props<{ error: string }>()
)

export const updatePessoasFilter = createAction(
    `${ACTION_PREFIX} Update pessoas filter`,
    props<{ filter: Filter }>()
)

export const updatePessoasDirection = createAction(
    `${ACTION_PREFIX} Update pessoas direction`,
    props<{ directions: Direction[] }>()
)
