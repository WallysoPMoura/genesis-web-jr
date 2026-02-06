import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { NAV_ITEMS, item } from 'src/app/nav';

import * as fromStore from '../../@core/store';
import { Store } from '@ngrx/store';
import { distinctUntilChanged, filter, firstValueFrom, map, tap } from 'rxjs';
import { GenericObject } from '../intefaces/generic.interface';

@Injectable({
  providedIn: 'root'
})
export class ToolService {

  selectedPesoa!: number | null

  constructor(private router: Router, private store: Store<fromStore.AppState>) {
    this.store.select(fromStore.selectSelectedPessoaId)
      .subscribe({ next: pessoa => this.selectedPesoa = pessoa })
  }

  public get moduleName(): string {
    return NAV_ITEMS.filter(item => item.tool.includes(this.toolName)).at(0)!.module
  }

  public get toolName(): string {
  const url = this.router.url.substring(1);
  // Se o tamanho for maior que 19 caracteres, pega os últimos 9, senão pega os últimos 3

  return url.length == 19 ? url.slice(-9) : url.slice(-3);
}


  public get tableTool() {
    return NAV_ITEMS.filter(item => item.module == this.moduleName)[0].items[0]
  }

  public get tool() {
    return NAV_ITEMS.filter((item) => item.tool.includes(this.toolName)).shift()
  }

  /**
   * Retorna os dados da ferramenta
   */
  async data(): Promise<GenericObject> {
    // A origem do dado
    const source$ = this.store.select(fromStore.selectFerramentaData).pipe(
      filter(data => !!data),
      distinctUntilChanged(),
    )

    // Retorna o primeira valor da origem
    return await firstValueFrom(source$)
  }

  /*
  Navegação lateral vinculada ao redux
  public get items(): item[] {
    if (this.selectedPesoa) return this.tool?.items || []

    return [];
    // return [this.tool?.items[0]!] || [];
  }
    */

  //Sem Redux
  public get items(): item[] {
   return this.tool?.items || []
  }
}
