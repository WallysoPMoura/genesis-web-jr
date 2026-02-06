import { Injectable } from '@angular/core';
import { Field } from '../intefaces/fomulario';

@Injectable({
  providedIn: 'root'
})
export class FieldService {

  constructor() { }

  public placeholder(field: Field): string {
    return field.placeholder || field.label || ""
  }

  public size(field: Field): string {
    return 'sz-' + field.size
  }


}
