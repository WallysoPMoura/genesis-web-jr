import { PessoaAdapter, selectPessoaState } from "./pessoa.reducers";
import { createSelector } from "@ngrx/store"

const {
    selectIds: selectPessoasIds,
    selectEntities: selectPessoasEntities,
    selectAll: selectAllPessoas,
    selectTotal: selectTotalPessoas,
} = PessoaAdapter.getSelectors();

export const allPessoas = createSelector(
    selectPessoaState,
    selectAllPessoas
)

export const allComboboxItems = createSelector(
    selectPessoaState,
    state => state.items
)

// Seleciona o ID da pessoa selecionada
export const selectSelectedPessoaId = createSelector(
    selectPessoaState,
    state => state.selectedPessoaId
)

// Seleciona a pessoa com o id da pessoa selecionada
export const selectSelectedPessoa = createSelector(
    allPessoas,
    selectSelectedPessoaId,
    (entities, id) => entities && id ? entities.find(p => p.cpId === id) : null
)

// Seleciona o filtro de pessoas
export const selectFilters = createSelector(
    selectPessoaState,
    state => state.filter
)

export const selectDirections = createSelector(
    selectPessoaState,
    state => state.directions
)

// Seleciona as pessoas com os filtros aplicados
export const selectFilteredPessoas = createSelector(
    allPessoas,
    selectFilters,
    selectDirections,
    (pessoas, filter, directions) => {
        if (!pessoas) return []

        // if (filter?.key && filter?.value) {
        //     // Separa o valor de pesquisa por espaços e
        //     // mantem grupos separados por aspas duplas
        //     const terms: string[] = filter.value.match(/"[^"]+"|\S+/g) || [];

        //     // Filtra as pessoas que contem pelo menos um dos termos
        //     pessoas = pessoas.filter(pessoa => terms.some(t => pessoa[filter.key].toLowerCase().includes(t.toLowerCase())))
        // }

        directions.forEach(direction => {
            pessoas.sort((a, b) => {
                const identifierA = a[direction.identifier];
                const identifierB = b[direction.identifier];

                if (typeof identifierA === 'number' && typeof identifierB === 'number') {
                    return direction.direction === 'desc' ? identifierB - identifierA : identifierA - identifierB;
                } else {
                    const comparison = String(identifierA).localeCompare(String(identifierB));
                    return direction.direction === 'desc' ? -comparison : comparison;
                }
            })
        })

        return pessoas
    }
)

export const selectPessoasLoading = createSelector(
    selectPessoaState,
    state => state.loading
)

export const selectPessoasPagination = createSelector(
    selectPessoaState,
    state => state.pagination
)

export const selectPessoasPage = createSelector(
    selectPessoaState,
    state => state.page
)

export const selectPessoasPageSize = createSelector(
    selectPessoaState,
    state => state.size
)