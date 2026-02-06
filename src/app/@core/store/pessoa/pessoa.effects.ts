import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Injectable } from '@angular/core';
import { catchError, map, mergeMap, withLatestFrom, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

import * as actions from './pessoa.actions'
import { Store, select } from '@ngrx/store';
import * as fromStore from '../../../@core/store';

import { ApiFormService } from "../../services/api-form.service";

@Injectable()
export class PessoaEffects {
    constructor(private actions$: Actions, private boardService: ApiFormService, private store: Store<fromStore.AppState>) { }

    getPessoas$ = createEffect(() => this.actions$.pipe(
        ofType(actions.getPessoas, actions.updatePessoasPage, actions.updatePessoasPageSize, actions.updatePessoasFilter),
        withLatestFrom(this.store.pipe(select(fromStore.selectPessoasPage)), this.store.pipe(select(fromStore.selectPessoasPageSize)), this.store.pipe(select(fromStore.selectFilters))),
        switchMap(([_, page, size, filter]) => this.boardService.getPessoas({ page, size }, filter)
            .pipe(
                map(pagination => actions.getPessoasSuccess({ pagination })),
                catchError((error) => of(actions.getPessoasError({ error })))
            ))
    ))

    getPessoasCombobox$ = createEffect(() => this.actions$.pipe(
        ofType(actions.getPessoasCombobox),
        mergeMap(() => this.boardService.getPessoasCombox().pipe(
            map(pessoas => actions.getPessoasComboboxSuccess({ pessoas })),
            catchError(error => of(actions.getPessoasComboboxError({ error })))
        ))
    ))
}
