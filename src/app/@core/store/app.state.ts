import { ActionReducerMap } from '@ngrx/store';

import { PessoaEffects, PessoasState, pessoaReducer } from "./pessoa";
import { FerramentaReducer, FerramentaEffects, FerramentaState } from './ferramenta';
import { PesquisaEffects, PesquisaReducer, PesquisaState } from './pesquisa';
import { DropboxItemsEffects, DropboxItemsReducer, DropboxItemsState } from './dropbox';

export interface AppState {
    pessoas: PessoasState,
    ferramenta: FerramentaState,
    pesquisa: PesquisaState,
    dropbox: DropboxItemsState
}

export const reducers: ActionReducerMap<AppState> = {
    pessoas: pessoaReducer,
    ferramenta: FerramentaReducer,
    pesquisa: PesquisaReducer,
    dropbox: DropboxItemsReducer
}

export const effects = [
    PessoaEffects,
    FerramentaEffects,
    PesquisaEffects,
    DropboxItemsEffects
]