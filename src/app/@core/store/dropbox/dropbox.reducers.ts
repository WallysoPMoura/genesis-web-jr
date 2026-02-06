import { Action, createFeatureSelector, createReducer } from "@ngrx/store";
import { immerOn } from "ngrx-immer/store";

import * as actions from './dropbox.actions'

export interface DropboxItemsState {
    endpoint: string;
    items: any | Array<any>;
    loading: boolean;
    error: string;
}

const initialDropboxItemsState: DropboxItemsState = {
    endpoint: '',
    items: {},
    loading: false,
    error: '',
}

const reducer = createReducer(
    initialDropboxItemsState,

    immerOn(actions.getDropboxItems, (state, { endpoint }) => {
        state.endpoint = endpoint
        state.loading = true
    }),

    immerOn(actions.getDropboxItemsSuccess, (state, { endpoint, items }) => {
        state.items[endpoint] = items
    }),

    immerOn(actions.getDropboxItemsError, (state, { error }) => {
        state.error = error
    })
)


export const DropboxItemsReducer = (state: DropboxItemsState | undefined, action: Action) => reducer(state, action)

export const selectDrioboxItemsState = createFeatureSelector<DropboxItemsState>('dropbox')