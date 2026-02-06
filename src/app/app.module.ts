import { NgModule } from '@angular/core';
import { BrowserModule, HammerModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AngularSvgIconModule } from 'angular-svg-icon';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthModule } from './auth/auth.module';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SimpleModalModule } from 'ngx-simple-modal';
import { CoreModule } from './@core/core.module';
import { NgxMaskModule } from 'ngx-mask';
import { NgxSpinnerModule } from 'ngx-spinner';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { reducers, metaReducers, effects } from './@core/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';

import { environment } from 'src/environments/environment';
import { DatePipe } from '@angular/common';
import { CanDeactivateGuard } from './@core/auth/can-deactivate-guard';
import { CnpjCpfValidator } from './@core/validators/cnpjcpf.validator';
import { JWT_OPTIONS, JwtModule } from '@auth0/angular-jwt';

// ...existing code...
export function jwtOptionsFactory() {
  return {
    tokenGetter: () => {
      return localStorage.getItem('token');
    },
    allowedDomains: [environment.API_URL],
    disallowedRoutes: [`${environment.API_URL}login`],
  };
}

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CoreModule,
    NgxMaskModule.forRoot(),
    NgxSpinnerModule.forRoot(),

    //Module Routes
    RouterModule,

    StoreModule.forRoot(reducers, { metaReducers }),
    EffectsModule.forRoot(effects),
    StoreDevtoolsModule.instrument({ maxAge: 50, logOnly: environment.production }),

    HammerModule,


    BrowserAnimationsModule,

    AngularSvgIconModule.forRoot(),
    SimpleModalModule.forRoot({ container: "modal-container" }),

    JwtModule.forRoot({
      jwtOptionsProvider: {
        provide: JWT_OPTIONS,
        useFactory: jwtOptionsFactory,
      },
    }),
  ],
  providers: [
    DatePipe,CanDeactivateGuard,CnpjCpfValidator
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
