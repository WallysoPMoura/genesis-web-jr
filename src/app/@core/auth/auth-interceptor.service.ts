import { Injectable } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { switchMap, catchError } from 'rxjs/operators';
import { AuthService } from './auth.service';

@Injectable()
export class AuthInterceptorService implements HttpInterceptor {

  constructor(private auth: AuthService) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    if (req.url.includes('/login') || req.url.includes('/refresh')) {
      return next.handle(req);
    }
    const cloneReq = getreqWithUpdatedToken(req, this.auth);

    return next.handle(cloneReq).pipe(
      catchError((error) => {
        if (this.auth.isAccessTokenInvalido()) {
          return this.auth.refresh().pipe(
            switchMap(newToken => {
              if (newToken) {
                const authReq = req.clone({
                  headers: new HttpHeaders({
                    'Authorization': `Bearer ${newToken}`,
                    'Content-Type': 'application/json'
                  })
                });
                return next.handle(authReq);
              } else {
                throw Error('Sessão expirou!');
              }
            })
          );
        }
        throw error;
      })
    )
  }

}
const getreqWithUpdatedToken = (req: HttpRequest<any>, auth: AuthService) => {
  
  const token = auth.getToken();
  if (!token) return req;

  let headers = req.headers.set('Authorization', `Bearer ${token}`);

  // Só adiciona Content-Type json se NÃO for FormData
  if (!(req.body instanceof FormData)) {
    headers = headers.set('Content-Type', 'application/json');
  }

  return req.clone({ headers });
}
