import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from './services/api.service';
import { UtilsService } from './services/utils.service';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NotifierModule } from 'angular-notifier';
import { CnpjCpfValidator } from './validators/cnpjcpf.validator';
import { AuthInterceptorService } from './auth/auth-interceptor.service';
import { AuthService } from './auth/auth.service';
import { environment } from 'src/environments/environment';
// ...existing code...
// removed: import { JWT_OPTIONS, JwtModule } from '@auth0/angular-jwt';
const SERVICES = [
  ApiService,

  UtilsService,
  AuthService,

]

// ...existing code...
@NgModule({
  declarations: [
    CnpjCpfValidator
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    NotifierModule,
    // JwtModule.forRoot removed from here
    // StoreModule.forRoot(reducers, { metaReducers }),
    // EffectsModule.forRoot(effects),


  ],
  providers: [
    ...SERVICES,
      {
          provide: HTTP_INTERCEPTORS,
          useClass: AuthInterceptorService,
          multi: true
        }
  ],
  exports:[
    CnpjCpfValidator
  ]
})
export class CoreModule { }
