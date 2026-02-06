import { createAction, props } from "@ngrx/store"
import { FerramentaFilter } from "../../intefaces/ferramenta-filter.interface"
import { CreateableFerramentaTableData, DeletableFerramentaTableData, SaveableFerramentaTableData, UpdatableFerramentaTableData } from "../../intefaces/ferramenta-store.interface"
import { Action } from "../../enums/action-enum"
import { Upsertable } from "../../intefaces/upsert"
import { Response } from "../../intefaces/response.interface"
import { DeletableFerramentaData } from "../../intefaces/ferramenta-delete.interface"

const ACTION_PREFIX = '[FERRAMENTA]'

export const setSelectedFerramenta = createAction(
    `${ACTION_PREFIX} Set selected ferramenta`,
    props<{ ferramenta: number }>()
)

export const setFerramentaAction = createAction(
    `${ACTION_PREFIX} Set ferramenta action`,
    props<{ action: Action }>()
)

export const getFerramentaData = createAction(
    `${ACTION_PREFIX} Get ferramenta data`,
    props<{ filter: FerramentaFilter }>()
)

export const getFerramentaDataSuccess = createAction(
    `${ACTION_PREFIX} Get ferramenta data success`,
    props<{ ferramenta: string, data: {} }>()
)

export const getFerramentaDataError = createAction(
    `${ACTION_PREFIX} Get ferramenta data Error`,
    props<{ error: string }>()
)

export const createFerramentaTableData = createAction(
    `${ACTION_PREFIX} Create ferramenta table data`,
    props<{ createable: CreateableFerramentaTableData }>()
)

export const updateFerramentaTableData = createAction(
    `${ACTION_PREFIX} Update ferramenta table data`,
    props<{ updateable: UpdatableFerramentaTableData }>()
)


export const deleteFerramentaTableData = createAction(
    `${ACTION_PREFIX} Delete ferramenta table data`,
    props<{ deletable: DeletableFerramentaTableData }>()
)

export const deleteFerramentaData = createAction(
    `${ACTION_PREFIX} Delete ferramenta data`,
    props<{ deletable: DeletableFerramentaData }>()
)

export const deleteFerramentaDataSuccess = createAction(
    `${ACTION_PREFIX} Delete ferramenta data success`,
    props<{ response: Response }>()
)

export const deleteFerramentaDataError = createAction(
    `${ACTION_PREFIX} Delete ferramenta data error`,
    props<{ error: any }>()
)

export const nothing = createAction(
    `Nothing`,
)

export const clearFerramentaData = createAction(
    `${ACTION_PREFIX} Clear ferramenta data`,
    props<{ ferramenta: number }>()
)

export const resetFerramentaData = createAction(
    `${ACTION_PREFIX} Reset ferramenta data`,
    props<{ ferramenta: number }>()
)

export const upsertFerramentaData = createAction(
    `${ACTION_PREFIX} Upsert ferramenta data`,
    props<{ upsertable: Upsertable }>()
)

export const upsertFerramentaDataSuccess = createAction(
    `${ACTION_PREFIX} Upsert ferramenta data success`,
    props<{ response: Response }>()
)

export const upsertFerramentaDataError = createAction(
    `${ACTION_PREFIX} Upsert ferramenta data error`,
    props<{ error: any }>()
)
