import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class CepService extends ApiService {

  override API_URL: string = environment.CEP_URL;

}
