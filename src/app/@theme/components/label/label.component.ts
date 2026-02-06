import { Component, Input } from '@angular/core';
import { FormGroup, Validators } from "@angular/forms"
import { Field } from 'src/app/@core/intefaces/fomulario';

@Component({
  selector: 'ge-label',
  templateUrl: './label.component.html',
  styleUrls: ['./label.component.scss']
})
export class LabelComponent {

  @Input('form') form!: FormGroup
  @Input('field') field!: Field
  @Input() invalidoCpfCnpj!: boolean;

  public get label(): string {
    return this.field.label || ""
  }

  public get isRequired(): boolean {
    const validators = [
      Validators.required
    ]

    return validators.some(validator => this.form.get(this.field.control)?.hasValidator(validator))
  }
}
