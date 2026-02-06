import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Field } from 'src/app/@core/intefaces/fomulario';
import { FieldService } from 'src/app/@core/services/field.service';

@Component({
  selector: 'ge-mask-input',
  templateUrl: './mask-input.component.html',
})
export class MaskInputComponent {

  @Input('field') field!: Field
  @Input('form') form!: FormGroup

  constructor(private fieldService: FieldService) { }

  public get placeholder(): string {
    return this.fieldService.placeholder(this.field)
  }
}
