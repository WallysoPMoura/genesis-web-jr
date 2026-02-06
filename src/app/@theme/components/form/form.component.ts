import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Card, Field } from 'src/app/@core/intefaces/fomulario';
import { FieldService } from '../../../@core/services/field.service'
import { FormService } from 'src/app/@core/services/form.service';
import { Ferramenta } from 'src/app/@core/container/Ferramenta';
import { Container } from 'src/app/@core/container/Container';
import { ToolService } from 'src/app/@core/services/tool.service';
import { Action } from 'src/app/@core/enums/action-enum';
import { TableActionEvent } from 'src/app/@core/intefaces/emissions.interface';
import { Column, Table } from 'src/app/@core/intefaces/tabela';

import { Store } from '@ngrx/store';
import * as fromStore from '../../../@core/store';
import * as _ from 'lodash';

import { v4 as uuid } from 'uuid';
import { GenericObject } from 'src/app/@core/intefaces/generic.interface';
import { Observable, Subscription, distinctUntilChanged, filter, skip, tap } from 'rxjs';

import * as moment from 'moment';

@Component({
  selector: 'ge-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent implements OnInit {


  private container: Container = Container.instance;

  @Input() ferramenta!: Ferramenta;

  @Input() businessLogic!: () => void

  @Output() submit = new EventEmitter<any>();
  @Output() event = new EventEmitter<TableActionEvent>();

  buttonSubscriptions: Subscription[] = [];

  constructor(
    private fieldService: FieldService,
    private formService: FormService,
    private toolsService: ToolService,
    private store: Store<fromStore.AppState>
  ) { }

  ngOnInit(): void {
    if (this.ferramenta === undefined) {
      throw new Error('Ferramenta required!');
    }

    this.setup()
  }

  ngOnDestroy() {
    this.buttonSubscriptions.forEach(subscribe => subscribe.unsubscribe());
  }


  get currentAction() {
    return this.container.getModule(this.toolsService.moduleName).currentAction as Action;
  }

  /**
   * Retorna um array de campos do tipo button
   */
  get buttons(): Field[] {
    return this.ferramenta.fields.filter(field => field.type == 'button')
  }

  /**
   * Retorna os valuChanges do botão
   */
  buttonValueChanges(control: string): Observable<any> | undefined {
    return this.ferramenta?.form?.get(control)?.valueChanges.pipe(
      skip(1),
      distinctUntilChanged(),
    )
  }

  class(field: Field): string {
    return this.fieldService.size(field)
  }

  /**
   * Retorna o título se não um card de campos.
  */
  tableTitle(card: Card): string | undefined {
    return !card.rows ? card.title : undefined
  }

  onSubmit() {
  }

  /**
   * Retorna verdairo se
   */
  disabled(card: Card): boolean {
    const fields = this.formService.fields([card])

    if (fields.every(field => field.type != 'button')) return false

    return fields
      .filter(field => field.type != 'button')
      .every(field => {
        const value = this.ferramenta.form.get(field.control)?.value

        return value == null || value == undefined || value == ""
      })
  }

  setup() {
    this.buttons.forEach(button => {
      const sub: Subscription | undefined = this.buttonValueChanges(button.control)?.pipe(
        filter(value => !!value),
        tap(() => {

          // Encontra a tabela com o mesmo nome que o botão
          const table = this.formService.tables(this.ferramenta.cards).find(table => table.tableConfig?.collection == button.control);

          // Retorna se não encountrou ou se não tem configuração
          if (!table || !table.tableConfig) return

          // Os dados que serão atualziados ou inseridos
          const data = this.constructData(table)

          // Verifica se está atualizando ou inserindo um registro novo
          this.ferramenta.form.get(table.tableConfig.itemKey)?.value
            ? this.update(table, data)
            : this.create(table, data)
        })
      ).subscribe()

      if (sub) {
        this.buttonSubscriptions.push(sub)
      }

    })
  }

  /**
   *
   */
  constructData(table: Table): GenericObject {
    let data: GenericObject = {};

    table.columns
      .map(column => {
        // const control = column.identifier.split('.').pop()!

        let field: Field = this.ferramenta.fields
          .find(field => field.fullpath === column.identifier) ?? this.ferramenta.findField(column.identifier.split('.').pop()!)

        return { ...column, field }
      })
      .filter(column => {

        if (typeof this.ferramenta.form.get(column.field.control)?.value?.value == 'object')
          return this.ferramenta.form.get(column.field.control)?.value?.value;

        if (typeof this.ferramenta.form.get(column.field.control)?.value != 'string')
          return true;

        // return !!(this.ferramenta.form.get(column.field.control)?.value?.value ?? this.ferramenta.form.get(column.field.control)?.value);
        return this.ferramenta.form.get(column.field.control)?.value;
      })
      .forEach(column => {
        let path = column.identifier

        let value = this.ferramenta.form.get(column.field.control)?.value?.value ?? this.ferramenta.form.get(column.field.control)?.value

        if (column.field.type === 'search' && typeof value == 'object' && !value?.value) {
          value = null;
          path = path.split('.')[0]
        }

        // console.log(column, path, value)

        _.set(data, path, value);
      })

    return data
  }

  update(table: Table, data: GenericObject) {
    this.store.dispatch(fromStore.updateFerramentaTableData({
      updateable: {
        key: table.tableConfig!.itemKey,
        collection: table.tableConfig!.collection,
        value: data[table.tableConfig!.itemKey],
        ferramenta: +this.ferramenta.name,
        data: data
      }
    }))

    this.clearTableControls(table)
  }

  create(table: Table, data: GenericObject) {
    data[table.tableConfig?.itemKey!] = uuid()

    this.store.dispatch(fromStore.createFerramentaTableData({
      createable: {
        ferramenta: +this.ferramenta.name,
        collection: table.tableConfig!.collection,
        data
      }
    }))

    this.clearTableControls(table)
  }

  /**
   * Limpa os controles utilizados para preencher a tabela.
   */
  clearTableControls(table: Table): void {
    table.columns.forEach(column => {

      const control = column.identifier.split('.').pop()!;

      // this.ferramenta.form.get(column.identifier.split('.').pop()!)?.patchValue(null, { emitEvent: false })

      const field = this.ferramenta.findField(control);

      if (field.type == 'search' || field.type == 'select' || field.type == 'file') {
        this.ferramenta.form.get(control)?.patchValue(null);
      } else {
        this.ferramenta.form.get(control)?.patchValue(null, { emitEvent: false });
      }

    });
  }

  onTableEvent(table: Table, event: TableActionEvent) {
    this.event.emit(event)

    switch (event.type) {
      case 'view':
        break;
      case 'edit':
        this.edit(table, event)
        break;
      case 'delete':
        this.delete(table, event)
        break;
    }
  }

  edit(table: Table, event: TableActionEvent) {
    const columns = table.columns.map((column: Column) => column.identifier);

    this.ferramenta.fields
      .filter(field => columns.includes(field.fullpath || field.control))
      .forEach(field => {
        let value: any

        if (field.type === 'search') {
          value = {
            label: _.get(event.data, field.valueKey),
            value: _.get(event.data, field.primaryKey),
          };
        } else if (field.type === 'date') {
          value = moment(_.get(event.data, field.fullpath ?? field.control)).format('YYYY-MM-DD')
        } else {
          value = _.get(event.data, field.fullpath ?? field.control);
        }

        if (typeof value == 'string' && !value) return

        this.ferramenta.form.get(field.control)?.patchValue(value)
      })
  }

  delete(table: Table, event: TableActionEvent) {
    if (!table.tableConfig) return

    this.store.dispatch(fromStore.deleteFerramentaTableData({
      deletable: {
        key: table.tableConfig.itemKey,
        value: event.data[table.tableConfig.itemKey],
        ferramenta: +this.ferramenta.name,
        collection: table.tableConfig.collection
      }
    }))
  }

}
