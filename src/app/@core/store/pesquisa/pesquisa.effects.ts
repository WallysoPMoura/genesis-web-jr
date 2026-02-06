import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Injectable } from '@angular/core';
import { catchError, map, mergeMap, withLatestFrom, } from 'rxjs/operators';
import { of } from 'rxjs';
import { ApiFormService } from "../../services/api-form.service";

import * as actions from './pesquisa.actions'
import { Store, select } from '@ngrx/store';
import * as fromStore from '../../../@core/store';


@Injectable()
export class PesquisaEffects {
    constructor(
        private actions$: Actions,
        private boardService: ApiFormService,
        private store: Store<fromStore.AppState>
    ) { }

    getTableData$ = createEffect(() => this.actions$.pipe(
        ofType(actions.getTableData, actions.setPesquisaTableFilter, actions.setPesquisaTablePage, actions.setPesquisaTableSize),
        withLatestFrom(
            this.store.pipe(select(fromStore.selectPesquisaTableEndpoint)),
            this.store.pipe(select(fromStore.selectPesquisaTablePage)),
            this.store.pipe(select(fromStore.selectPesquisaTablePageSize)),
            this.store.pipe(select(fromStore.selectPesquisaTableFilter)),
        ),
        mergeMap(([_, endpoint, page, size, filter]) => this.boardService.getPesquisaTableData({ endpoint, page, size, filter}).pipe(
            map(data => actions.getTableDataSuccess({ data })),
            catchError((error) => of(actions.getTableDataError({ error })))
        ))
    ))
}