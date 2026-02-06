import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateChild, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable, map } from 'rxjs';


import { Store, select } from '@ngrx/store';
import * as fromStore from '../../@core/store';
import { ToolService } from '../services/tool.service';
import { Ferramenta } from '../container/Ferramenta';
import { NAV_ITEMS } from 'src/app/nav';

@Injectable({
  providedIn: 'root'
})
export class ToolsGuard implements CanActivateChild {

  constructor(private store: Store<fromStore.AppState>, private router: Router, private toolService: ToolService) {

  }

  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    if (childRoute.component && new childRoute.component instanceof Ferramenta) {

      const tool = childRoute.routeConfig?.path?.replace('fer-', '');
      const module = NAV_ITEMS.filter(item => item.tool.includes(tool!)).at(0)!.module
      const tableTool = NAV_ITEMS.filter(item => item.module == module)[0].items[0]

      // alert(JSON.stringify(tool))
      // alert(JSON.stringify(module))
      // alert(JSON.stringify(tableTool))

      if (tool && +tool >= 40) {
        return true
      }

      return this.store.pipe(
        select(fromStore.selectSelectedPessoaId),
        map(id => {
          if (!id) this.router.navigate(['tools', tableTool.link])
          return true
        })
      )

    }
    return true
  }

}
