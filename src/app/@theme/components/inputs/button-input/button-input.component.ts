import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Field } from 'src/app/@core/intefaces/fomulario';
import { FieldService } from 'src/app/@core/services/field.service';

import { Store, select } from '@ngrx/store';
import * as fromStore from 'src/app/@core/store'
import { Action } from 'src/app/@core/enums/action-enum';
import { tap } from 'rxjs';
import { Ferramenta } from 'src/app/@core/container/Ferramenta';
import { FormService } from 'src/app/@core/services/form.service';
import { Table } from 'src/app/@core/intefaces/tabela';

@Component({
  selector: 'ge-button-input',
  templateUrl: './button-input.component.html',
  styleUrls: ['./button-input.component.scss']
})
export class ButtonInputComponent implements OnInit {

  @Input() ferramenta!: Ferramenta;

  @Input('field') field!: Field

  @Input('form') form!: FormGroup

  @Input('disabled') disabled!: boolean

  currectAction!: Action

  tables!: Table[];

  constructor(
    private fieldService: FieldService,
    private formService: FormService,
    public store: Store<fromStore.AppState>
  ) { }

  ngOnInit(): void {

    this.tables = this.formService.tables(this.ferramenta.cards)

    this.store.pipe(
      select(fromStore.selectAction),
      tap(action => this.currectAction = action)
    ).subscribe()
  }

  get isTableAction() {
    return this.tables.filter((table: Table) => table.tableConfig?.collection == this.field.control)?.length > 0;
  }

  get placeholder(): string {
    if (this.isTableAction) {
      return this.currectAction == 'editar'
        ? 'Salvar'
        : this.fieldService.placeholder(this.field)
    }

    return this.fieldService.placeholder(this.field);
  }

  get isDisabled() {
    if (this.isTableAction) {
      return this.disabled || this.form.invalid || this.form.get(this.field.control)?.disabled;
    }

    return this.disabled;
  }

  /**
   * Incrementa o valor do control para que um evento possa ser emitido.
   */
  increment() {
    const control = this.form.get(this.field.control)!

    let value = control.value ?? 1

    value += 1

    control.patchValue(value, { emitEvemt: value > 1 })
  }

}
