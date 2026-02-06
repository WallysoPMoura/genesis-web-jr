import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Observable, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private urltoken: string;
  public jwtPayload: any;

  constructor(private http: HttpClient, private jwtHelper: JwtHelperService, private route: Router) {
    this.urltoken = `${environment.API_URL}`;
    this.urlRevoke = `${environment.API_URL}revoke`
    this.carregarToken();
  }

  login(usuario: string, senha: string, company: number): Observable<any> {
    const body = { username: usuario, password: senha, company: company };

    return this.http.post<any>(`${this.urltoken}login`, body, { withCredentials: true }).pipe(
      switchMap(response => {
        const token = response.access_token;
        this.decode(token);
        return of(token);
      }),
      catchError(err => {
        console.error('Erro no login', err);
        return of(null);
      })
    );
  }

  refresh(): Observable<string | null> {
    return this.http.post<any>(`${this.urltoken}refresh`, {}, { withCredentials: true }).pipe(
      switchMap(response => {
        console.log('Gerado novo token');
        const newToken = response.access_token;
        this.decode(newToken);
        return of(newToken);
      }),
      catchError(err => {
        console.error('Erro ao atualizar token', err);
        return of(null);
      })
    );
  }

  revoke() {
    this.limparToken();
    return this.http.delete<any>(`${this.urltoken}revoke`, { withCredentials: true }).subscribe()
  }

  isAccessTokenInvalido(): boolean {
    const token = localStorage.getItem('token');
    if (!token) return true;

    try {
      const expirado = this.jwtHelper.isTokenExpired(token);
      return expirado;
    } catch (e) {
      console.warn('Erro ao verificar validade do token:', e);
      return true;
    }
  }


  decode(token: string): void {
    this.jwtPayload = this.jwtHelper.decodeToken(token);
    localStorage.setItem('token', token);
  }

  limparToken() {
    localStorage.removeItem('token');
    this.jwtPayload = null;
  }
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  carregarToken(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.decode(token);
    }
  }

  urlRevoke;

  logout() {
    return this.http.delete<any>(`${this.urlRevoke}`, { withCredentials: true }).subscribe(
      resp => {
        this.limparToken();
        this.route.navigate(['/auth/login']);
      }
    )
  }


  get username() {
    return this.jwtPayload?.user_name;
  }

  get clientId() {
    return this.jwtPayload?.client_id;
  }

  get company() {
    return this.jwtPayload?.companyName;
  }


}
