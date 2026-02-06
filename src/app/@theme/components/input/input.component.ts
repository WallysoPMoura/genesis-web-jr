import { Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Ferramenta } from 'src/app/@core/container/Ferramenta';
import { Field } from 'src/app/@core/intefaces/fomulario';

@Component({
  selector: 'ge-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
})

export class InputComponent {

  @Input() ferramenta!: Ferramenta;

  @Input('field') field!: Field

  @Input('form') form!: FormGroup

  @Input('disabled') disabled!: boolean

  @Input() invalidoCpfCnpj!: boolean;


  @Input() event!: EventEmitter<any>;


  constructor() {
  }

  public get type() {
    return this.field.type
  }

  verificar() {
    if (this.invalidoCpfCnpj) {
      return true
    } else {
      return false
    }
  }

}
