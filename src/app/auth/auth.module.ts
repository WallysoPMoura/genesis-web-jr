import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import { AuthComponent } from './auth.component';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ThemeModule } from '../@theme/theme.module';
import { CoreModule } from '../@core/core.module';

import { NotifierModule } from 'angular-notifier';

@NgModule({
  declarations: [
    AuthComponent,
    LoginComponent
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,

    ThemeModule,

    FormsModule,
    ReactiveFormsModule,

    NotifierModule.withConfig({
      behaviour: {
        autoHide: 3000,
        onClick: 'hide',
      },
    })
  ]
})
export class AuthModule { }
