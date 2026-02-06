import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from '@ngrx/effects';

import { ApiFormService } from "../../services/api-form.service";

import * as actions from './dropbox.actions'
import { catchError, map, of, switchMap } from "rxjs";

@Injectable()
export class DropboxItemsEffects {

    constructor(
        private actions$: Actions,
        private boardService: ApiFormService,
    ) { }

    getDropBoxItems$ = createEffect(() => this.actions$.pipe(
        ofType(actions.getDropboxItems),
        switchMap(({ endpoint }) => this.boardService.getDropboxItems(endpoint).pipe(
            map(items => actions.getDropboxItemsSuccess({ endpoint, items })),
            catchError(error => of(actions.getDropboxItemsError({ error })))
        ))
    ))
}