import { createAction, props } from "@ngrx/store"
import { Item } from "../../intefaces/dropdown"

const ACTION_PREFIX = '[DROPBOX]'

export const getDropboxItems = createAction(
    `${ACTION_PREFIX} Get dropbox items`,
    props<{ endpoint: string }>()
)

export const getDropboxItemsSuccess = createAction(
    `${ACTION_PREFIX} Get dropbox items success`,
    props<{ endpoint: string, items: Array<Item> }>()
)

export const getDropboxItemsError = createAction(
    `${ACTION_PREFIX} Get dropbox items error`,
    props<{ error: string }>()
)