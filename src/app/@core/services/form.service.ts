import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Card, Field } from '../intefaces/fomulario';
import { ActionInterface } from '../container/Types';
import { Table } from '../intefaces/tabela';

@Injectable({
  providedIn: 'root'
})
export class FormService {

  constructor(private formBuilder: FormBuilder) { }

  public buildForm(formulario: Array<Card>): FormGroup {
    const form = this.formBuilder.group({})
    const fields = this.fields(formulario)

    this.addControls(form, fields)
    return form;
  }

  public fields(formulario: Array<Card>): Array<Field> {
    return formulario.reduce((acc: Field[], card: any) => {
      card.rows?.forEach((row: any) => {
        row.forEach((field: Field) => {
          acc.push(field)
        })
      })
      return acc
    }, []);
  }

  public tables(formulario: Array<Card>): Table[] {
    return formulario.reduce((acc: Table[], card: Card) => {
      if (card.tables) {
        acc.push(...card.tables);
      }
      return acc;
    }, [])
  }


  private addControls(form: FormGroup, fields: Array<Field>): void {
    fields.forEach((field: Field) => {

      if (form.get(field.control)) {
        throw new Error(`Control with name "${field.control}" already exists in form group.`);
      }

      form.addControl(
        field.control,
        this.formBuilder.control({
          value: null,
          disabled: field.disabled || false
        }, field.validators),
      )
    })
  }

  /**
  * Atualiza um campo baseado nos valores de outros
  */
  public static updateField(action: ActionInterface & { form: FormGroup }) {
    // Obtém os valores de cada campo
    const values = action.fields.map(field => action.form.get(field)?.value);

    // Executa a função para obter o resutlado
    const result = action.callback(...values);

    // Executa a ação com o resultado
    action.execute(action.form, action.control, result)

    // Logs the action
    // console.log('Action executed.')
  }
}
