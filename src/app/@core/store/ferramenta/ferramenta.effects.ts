import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Injectable } from '@angular/core';
import { catchError, distinctUntilChanged, filter, map, mergeMap, tap, withLatestFrom, } from 'rxjs/operators';
import { of } from 'rxjs';
import { ApiFormService } from "../../services/api-form.service";

import * as actions from './ferramenta.actions'
import { Store, select } from '@ngrx/store';
import * as fromStore from '../../../@core/store';
import { HotToastService } from '@ngneat/hot-toast';

import * as _ from 'lodash';
import { ToolService } from '../../services/tool.service';
import { Router } from '@angular/router';
import { merge } from 'hammerjs';

@Injectable()
export class FerramentaEffects {
    constructor(
        private actions$: Actions,
        private boardService: ApiFormService,
        private store: Store<fromStore.AppState>,
        private hotToastService: HotToastService,
        private toolService: ToolService,
        private router: Router
    ) { }

    getFerramenta$ = createEffect(() => this.actions$.pipe(
        ofType(actions.getFerramentaData),
        mergeMap(({ filter }) => this.boardService.getFerramentaData(filter)
            .pipe(
                map(data => actions.getFerramentaDataSuccess({ data, ferramenta: filter.ferramenta.toString() })),
                catchError((error) => of(actions.getFerramentaDataError({ error })))
            ))
    ))

    upsertFerramentaData$ = createEffect(() => this.actions$.pipe(
        ofType(actions.upsertFerramentaData),
        mergeMap(({ upsertable }) => this.boardService.upsertFerramentaData(upsertable).pipe(
            map((response) => {
                this.hotToastService.success('Dados Salvo com sucessso!')

                this.store.dispatch(actions.setFerramentaAction({ action: 'visualizar' }))
                console.log('Alterou para visualizar em upsertFerramentaData')
                return actions.upsertFerramentaDataSuccess({ response })
            }),
            catchError((error) => {
                const message = this.message(error)

                this.hotToastService.error('Erro: ', error.message)

                this.store.dispatch(actions.setFerramentaAction({ action: 'editar' }))

                return of(actions.upsertFerramentaDataError({ error: message }))
            })
        ))
    ))

    deleteFerramentaData$ = createEffect(() => this.actions$.pipe(
        ofType(actions.deleteFerramentaData),
        mergeMap(({ deletable }) => this.boardService.deleteFerramentaTableData(deletable).pipe(
            map((response) => {
                this.hotToastService.success(response.success);

                //Alterar o código a baixo para ficar de forma dinâmica
                this.store.dispatch(fromStore.getPessoas());

                return actions.deleteFerramentaDataSuccess({ response })
            }),
            catchError((error) => {
                this.hotToastService.error(error.error)
                return of(actions.deleteFerramentaDataError({ error }))
            })
        ))
    ))

    setFerramentaAction$ = createEffect(() => this.actions$.pipe(
        ofType(actions.setFerramentaAction),
        distinctUntilChanged(),
        filter((action: any) => action.action == 'incluir'),
        tap(async (action: any) => {
            const insertableTool = this.toolService.tool?.insertableTool;
            if (insertableTool != null && insertableTool != this.toolService.toolName) {
                await this.router.navigate(['tools', `fer-${insertableTool}`]);
                this.store.dispatch(fromStore.setFerramentaAction({ action: action.action }))

                console.log('Alterou para visualizar em upsertFerramentaData', action)

                return;
            }
        })
    ))

    /**
     * Retorna uma mensagem generica ou a mensagem original.
     */
    private message(error: any): string {
        return typeof error.message === 'object' || error.message === '[object Object]'
            ? 'Houve um erro ao salvar os dados. Tente novamente.'
            : error.message
    }
}
