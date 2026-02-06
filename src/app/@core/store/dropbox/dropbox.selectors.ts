import { selectDrioboxItemsState } from "./dropbox.reducers";
import { createSelector } from "@ngrx/store"

export const selectDropboxItems = (endpoint: string) => createSelector(
    selectDrioboxItemsState,
    state => state.items[endpoint] ?? []
)