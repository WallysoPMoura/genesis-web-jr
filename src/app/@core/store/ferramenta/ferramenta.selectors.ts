import * as _ from "lodash";
import { selectFerramentaState } from "./ferramenta.reducers";
import { createSelector } from "@ngrx/store"


export const selectData = createSelector(
    selectFerramentaState,
    state => state.data
)

// Seleciona o nome da ferramenta que está ativa
export const selectFerramenta = createSelector(
    selectFerramentaState,
    state => state.selectedFerramenta
)

export const selectAction = createSelector(
    selectFerramentaState,
    state => state.action
)

export const selectFerramentaLoading = createSelector(
    selectFerramentaState,
    state => state.loading
)

export const selectFerramentaAction = createSelector(
    selectFerramentaState,
    state => state.action
)

export const selectFerramentaData = createSelector(
    selectFerramentaState,
    selectFerramenta,
    (state, ferramenta) => ferramenta ? state.data[ferramenta] : {}
)

export const selectFerramentaTableData = (table: string) => createSelector(
    selectFerramentaState,
    selectFerramentaData,
    (state, data) => {
        // console.log(data)
        if (!data) return []

        if (table in data) return data[table]

        return data
    }
);

export const selectFerrmentaDataHasChanged = createSelector(
    selectFerramentaState,
    state => {
        // Valida se uma ferramenta foi selecionada
        if (!state.selectedFerramenta) return false

        // Os dados alterados
        const data = state.data[state.selectedFerramenta]
        // Os dados originais
        const original = state.originalData[state.selectedFerramenta]

        // Valida se os dados alterados ou originais estão vazios
        if (_.isEmpty(data) || _.isEmpty(original)) return false

        // valida se os dados são diferentes
        return !_.isEqual(data, original)
    }
)
