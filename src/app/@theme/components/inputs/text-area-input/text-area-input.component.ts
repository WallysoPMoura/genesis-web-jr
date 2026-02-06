import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Field } from 'src/app/@core/intefaces/fomulario';
import { FieldService } from 'src/app/@core/services/field.service';

@Component({
  selector: 'ge-text-area-input',
  templateUrl: './text-area-input.component.html',
  styleUrls: ['./text-area-input.component.scss']
})
export class TextAreaInputComponent {

  @Input('field') field!: Field
  @Input('form') form!: FormGroup
  @Input('rows') rows: number = 10

  constructor(private fieldService: FieldService) { }

  public get placeholder(): string {
    return this.fieldService.placeholder(this.field)
  }

}
