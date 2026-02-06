import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ToolsComponent } from './tools.component';
import { ToolsGuard } from '../@core/guard/tools.guard';
import { CanDeactivateGuard } from '../@core/auth/can-deactivate-guard';


import { Fer050101001Component } from './fer-050101001/fer-050101001.component';
import { Fer050102001Component } from './fer-050102001/fer-050102001.component';
import { Fer050102002Component } from './fer-050102002/fer-050102002.component';
import { Fer050102003Component } from './fer-050102003/fer-050102003.component';
import { Fer050102004Component } from './fer-050102004/fer-050102004.component';
import { Fer050102005Component } from './fer-050102005/fer-050102005.component';
import { Fer050102006Component } from './fer-050102006/fer-050102006.component';
import { Fer050102007Component } from './fer-050102007/fer-050102007.component';



const routes: Routes = [
  {
    path: '',
    component: ToolsComponent,
    canActivateChild: [ToolsGuard],
    children: [
      {
        path: 'fer-050101001',
        component: Fer050101001Component
      } ,
      {
        path: 'fer-050102001',
        component: Fer050102001Component,
        canDeactivate:[CanDeactivateGuard]
      } ,
      {
        path: 'fer-050102002',
        component: Fer050102002Component,
        canDeactivate:[CanDeactivateGuard]
      } ,
      {
        path: 'fer-050102003',
        component: Fer050102003Component,
        canDeactivate:[CanDeactivateGuard]
      }
       ,
      {
        path: 'fer-050102004',
        component: Fer050102004Component
      },
      {
        path: 'fer-050102005',
        component: Fer050102005Component,
        canDeactivate:[CanDeactivateGuard]
      },
      {
        path: 'fer-050102006',
        component: Fer050102006Component,
        canDeactivate:[CanDeactivateGuard]
      },
      {
        path: 'fer-050102007',
        component: Fer050102007Component,
        canDeactivate:[CanDeactivateGuard]
      }


    ]
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule],
  providers: [CanDeactivateGuard]
})
export class ToolsRoutingModule { }
