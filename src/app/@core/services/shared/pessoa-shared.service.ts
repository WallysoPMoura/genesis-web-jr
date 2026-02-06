import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PessoaSharedService {
  private pessoaSubject = new BehaviorSubject<any>(this.getPessoaStorage());
  pessoa$ = this.pessoaSubject.asObservable();

  enviarPessoa(pessoa: any) {
    this.pessoaSubject.next(pessoa);
    localStorage.setItem('pessoa', JSON.stringify(pessoa));
  }

  resetPessoa() {
    this.pessoaSubject.next(null);
    localStorage.removeItem('pessoa');
  }

  private getPessoaStorage(): any {
    const pessoaSalva = localStorage.getItem('pessoa');
    return pessoaSalva ? JSON.parse(pessoaSalva) : null;
  }
}
