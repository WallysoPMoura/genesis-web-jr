import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PedidoSharedService {
  private pedidoSubject = new BehaviorSubject<any>(this.getPedidoStorage());
  pedido$ = this.pedidoSubject.asObservable();

  enviarPedido(pedido: any) {
    this.pedidoSubject.next(pedido);
    localStorage.setItem('pedido', JSON.stringify(pedido));
  }

  resetPedido() {
    this.pedidoSubject.next(null);
    localStorage.removeItem('pedido');
  }

  private getPedidoStorage(): any {
    const pedidoSalvo = localStorage.getItem('pedido');
    return pedidoSalvo ? JSON.parse(pedidoSalvo) : null;
  }
}
