import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ToolsRoutingModule } from './tools-routing.module';
import { ToolsComponent } from './tools.component';
import { ThemeModule } from '../@theme/theme.module';
import { NotFoundComponent } from '../not-found/not-found.component';
import { ReactiveFormsModule } from '@angular/forms';

import { Fer050101001Component } from './fer-050101001/fer-050101001.component';
import { Fer050102001Component } from './fer-050102001/fer-050102001.component';
import { Fer050102002Component } from './fer-050102002/fer-050102002.component';
import { Fer050102003Component } from './fer-050102003/fer-050102003.component';
import { Fer050102004Component } from './fer-050102004/fer-050102004.component';
import { Fer050102005Component } from './fer-050102005/fer-050102005.component';
import { Fer050102006Component } from './fer-050102006/fer-050102006.component';
import { Fer050102007Component } from './fer-050102007/fer-050102007.component';


const FERRAMENTAS = [
  Fer050101001Component,
  Fer050102001Component,
  Fer050102002Component,
  Fer050102003Component,
  Fer050102004Component,
  Fer050102005Component,
  Fer050102006Component,
  Fer050102007Component,
];

@NgModule({
  declarations: [
    ToolsComponent,
    NotFoundComponent,
    ...FERRAMENTAS,
  ],
  imports: [
    CommonModule,
    ToolsRoutingModule,
    ThemeModule,
    ReactiveFormsModule
  ]
})
export class ToolsModule { }
