import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CobSharedService {
  private cobSubject = new BehaviorSubject<any>(this.getcobStorage());
  cob$ = this.cobSubject.asObservable();

  enviarcob(cob: any) {
    this.cobSubject.next(cob);
    localStorage.setItem('cob', JSON.stringify(cob));
  }

  resetcob() {
    this.cobSubject.next(null);
    localStorage.removeItem('cob');
  }

  private getcobStorage(): any {
    const cobSalvo = localStorage.getItem('cob');
    return cobSalvo ? JSON.parse(cobSalvo) : null;
  }
}
