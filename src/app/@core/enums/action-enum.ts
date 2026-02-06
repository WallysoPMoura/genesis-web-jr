import { Store } from '@ngrx/store';
import * as fromStore from '../../@core/store';
import { Observable } from 'rxjs';

export const Actions = [
  'visualizar',
  'incluir',
  'editar',
  'salvar',
  'cancelar',
  'excluir',
] as const


export type Action = typeof Actions[number]
