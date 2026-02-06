import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Field } from 'src/app/@core/intefaces/fomulario';
import { FieldService } from 'src/app/@core/services/field.service';

@Component({
  selector: 'ge-number-input',
  templateUrl: './number-input.component.html',
  styleUrls: ['./number-input.component.scss']
})
export class NumberInputComponent {

  @Input('field') field!: Field
  @Input('form') form!: FormGroup

  constructor(private fieldService: FieldService) { }

  public get placeholder(): string {
    return this.fieldService.placeholder(this.field)
  }
}
