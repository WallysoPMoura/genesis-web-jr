import { Action, createFeatureSelector, createReducer } from "@ngrx/store";
import { immerOn } from "ngrx-immer/store";

import { Action as FerramentaAction } from "../../enums/action-enum";

import * as actions from './ferramenta.actions'
import { GenericObject } from "../../intefaces/generic.interface";

export interface FerramentaState {
    selectedFerramenta?: number,
    data: any | Array<GenericObject>;
    originalData: any | Array<GenericObject>;
    loading: boolean;
    action: FerramentaAction,
    error: string;
}

const initialFerramentaState: FerramentaState = {
    data: {},
    originalData: {},
    loading: false,
    action: 'visualizar',
    error: '',
}

const reducer = createReducer(
    initialFerramentaState,

    immerOn(actions.setSelectedFerramenta, (state, { ferramenta }) => {
        state.selectedFerramenta = ferramenta
    }),

    immerOn(actions.getFerramentaData, (state) => {
        state.loading = true;
    }),

    immerOn(actions.setFerramentaAction, (state, { action }) => {
        state.action = action
        console.log('Alterou em immerOn ', action)
    }),

    immerOn(actions.getFerramentaData, (state) => {
        state.action = 'visualizar'
        console.log('Alterou em immerOn ', state.action)

    }),

    immerOn(actions.getFerramentaDataSuccess, (state, { ferramenta, data }) => {
        state.originalData[ferramenta] = data

        state.data[ferramenta] = data

        state.loading = false
    }),

    immerOn(actions.getFerramentaDataError, (state, { error }) => {
        state.loading = false;
        state.error = error
    }),

    immerOn(actions.createFerramentaTableData, (state, { createable }) => {
        state.data[createable.ferramenta][createable.collection] = [
            ...state.data[createable.ferramenta][createable.collection],
            createable.data,
        ]
    }),

    immerOn(actions.updateFerramentaTableData, (state, { updateable }) => {
        state.data[updateable.ferramenta][updateable.collection] = [
            updateable.data,
            ...state.data[updateable.ferramenta][updateable.collection]
                .filter((item: GenericObject) => item[updateable.key] !== updateable.value),
        ]
    }),

    immerOn(actions.deleteFerramentaTableData, (state, { deletable }) => {
        state.data[deletable.ferramenta][deletable.collection] = [
            ...state.data[deletable.ferramenta][deletable.collection]
                .filter((item: GenericObject) => item[deletable.key] !== deletable.value),
        ]
    }),

    immerOn(actions.resetFerramentaData, (state, { ferramenta }) => {
        state.data[ferramenta] = state.originalData[ferramenta]
        //Adicionado pois não estava alterando a ação quando clicava em
        state.action = 'visualizar';
    }),

    immerOn(actions.clearFerramentaData, (state, { ferramenta }) => {
        state.data[ferramenta] = []
    }),

    immerOn(actions.upsertFerramentaDataSuccess, (state, { response }) => {
        const data = Array.isArray(response.objeto)
            ? response.objeto[0]
            : response.objeto

        state.data[state.selectedFerramenta!] = data
        state.originalData[state.selectedFerramenta!] = data
    }),
)

export const FerramentaReducer = (state: FerramentaState | undefined, action: Action) => reducer(state, action)

export const selectFerramentaState = createFeatureSelector<FerramentaState>('ferramenta')
