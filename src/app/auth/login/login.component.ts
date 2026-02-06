import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from 'src/app/@core/services/api.service';

import { NotifierService } from 'angular-notifier';
import { AuthService } from 'src/app/@core/auth/auth.service';
import { Router } from '@angular/router';
import { catchError, map } from 'rxjs';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  showingPassword: boolean = false;
  form: FormGroup = this.formBuilder.group({
    cliente: ['2', Validators.required],
    username: ['valber', Validators.required],
    password: ['123', Validators.required],
  });

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private cookieService: CookieService
  ) { }

  ngOnInit(): void { }

  async submit() {
    this.form.disable();

    // this.authService.logout();

    // const payload = { user: 'admin', password: 'admin' }

    // const formData = new FormData();
    // formData.append('cliente', 'genesis_pj_geh');
    // formData.append('username', 'Valber');
    // formData.append('password', '123');
    // formData.append('grant_type', 'password')


    // const a = `http://191.252.2.65:8080/genesis-core/oauth/token?username=${payload.username}&password=${payload.password}&grant_type=password&cliente=${payload.cliente}`;

    // const response = await this.http.post(a, {}, { headers: this.api.headers(headers), observe: 'response' })
    //   .toPromise()
    //   .then((response: any) => {
    //     this.form.enable();
    //   })

    //   console.warn(response)
    //   console.warn(document.cookie)

    // this.cookieService.set('Teste', 'Value')

    const { username, password, cliente } = this.form.value;
    const company = Number(cliente);

    this.authService.login(username, password, company).subscribe({
      next: () => {
        this.form.enable();
        setTimeout(() => this.authService.logout(), 1000 * 60 * 10)
        this.router.navigate(['/tools/fer-050101001'])
      },
      error: (error) => {
        this.form.enable();

        console.error(error)
      }
    });

  }

}
