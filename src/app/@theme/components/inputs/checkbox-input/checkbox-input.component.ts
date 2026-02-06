import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Field } from 'src/app/@core/intefaces/fomulario';
import { FieldService } from 'src/app/@core/services/field.service';

@Component({
  selector: 'ge-checkbox-input',
  templateUrl: './checkbox-input.component.html',
  styleUrls: ['./checkbox-input.component.scss']
})
export class CheckboxInputComponent {

  @Input('field') field!: Field
  @Input('form') form!: FormGroup
  
  constructor(public fieldService: FieldService) { }

  public get placeholder(): string {
    return this.fieldService.placeholder(this.field)
  }

}
