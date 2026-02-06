import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProdutoSharedService {
  private produtoSubject = new BehaviorSubject<any>(this.getProdutoStorage());
  produto$ = this.produtoSubject.asObservable();

  enviarProduto(produto: any) {
    this.produtoSubject.next(produto);
    localStorage.setItem('produto', JSON.stringify(produto));
  }

  resetProduto() {
    this.produtoSubject.next(null);
    localStorage.removeItem('produto');
  }

  private getProdutoStorage(): any {
    const produtoSalvo = localStorage.getItem('produto');
    return produtoSalvo ? JSON.parse(produtoSalvo) : null;
  }
}
