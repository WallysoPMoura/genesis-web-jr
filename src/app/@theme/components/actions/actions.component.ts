import { animate, style, transition, trigger } from '@angular/animations';
import { Component, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';
import { Action, Actions } from 'src/app/@core/enums/action-enum';
import { ToolService } from 'src/app/@core/services/tool.service';
import { Ferramenta } from 'src/app/@core/container/Ferramenta';
import { Store, select } from '@ngrx/store';
import * as fromStore from '../../../@core/store';
import { Observable, Subscription, distinctUntilChanged, filter, firstValueFrom, of, tap } from 'rxjs';
import { AbstractControl, FormGroup } from '@angular/forms';
import { FormService } from 'src/app/@core/services/form.service';
import { UtilsService } from 'src/app/@core/services/utils.service';
import { format, parseISO } from 'date-fns';
import { Card, Field, Infos } from 'src/app/@core/intefaces/fomulario';
import { SimpleModalService } from "ngx-simple-modal";
import { ConfirmationComponent } from '../confirmation/confirmation.component';
import { GenericObject } from 'src/app/@core/intefaces/generic.interface';
import { Table, TableConfig } from 'src/app/@core/intefaces/tabela';
import * as _ from 'lodash';
import { Router } from '@angular/router';

@Component({
  selector: 'ge-actions',
  templateUrl: './actions.component.html',
  styleUrls: ['./actions.component.scss'],
  animations: [
    trigger('fade', [
      transition('false => true', [
        style({ opacity: 0 }),
        animate('250ms ease-in', style({ opacity: 1 }))
      ]),
      transition('true => false', [
        style({ opacity: 1 })
      ])
    ])
  ]
})
export class ActionsComponent implements OnInit, OnDestroy {

  @Input() ferramenta!: Ferramenta;

  currentAction!: Action; // Certifique-se que Action é um enum ou um tipo com valores conhecidos.

  messages = {
    delete: 'Esta ação não poderá ser desfeita. Todos os dados associados a este cadastro de pessoa serão <b class="text-danger">perdidos permanentemente</b>. Tem certeza que deseja prosseguir com a exclusão?'
  }

  actionSubscription!: Subscription

  constructor(
    private elementRef: ElementRef,
    private toolService: ToolService,
    private store: Store<fromStore.AppState>,
    private service: FormService,
    private utils: UtilsService,
    private modalService: SimpleModalService,
    private router: Router
  ) {
  }

  ngOnInit(): void {
    const ref = this.elementRef.nativeElement;
    const parent = this.elementRef.nativeElement.parentElement.parentElement.parentElement.parentElement;

    parent.addEventListener('scroll', function (event: any) {
      ref.classList.toggle('fixed', event.target.scrollTop > 100);
    });

    this.actionSubscription = this.store.pipe(
      select(fromStore.selectAction),
      distinctUntilChanged(),
      tap((action) => {
        this[action].call(this)
        this.currentAction = action
      })
    ).subscribe()

    // this.store.pipe(
    //   select(fromStore.selectFerrmentaDataHasChanged),
    //   filter(value => typeof value === 'boolean'),
    //   tap(d => console.log(d))
    // ).subscribe()

    setTimeout(() => {
      console.log("Action: ", this.currentAction)
      if (this.currentAction != "incluir") {
        this.fillForm();
        this.store.dispatch(fromStore.resetFerramentaData({ ferramenta: +this.ferramenta.name }));
      }
    }, 1000);

  }

  ngOnDestroy(): void {
    this.actionSubscription.unsubscribe()
  }

  get fixed(): boolean {
    return this.elementRef.nativeElement.classList.contains('fixed');
  }

  get actions(): Action[] {
    return Actions.filter(item => item != 'visualizar');
  }

  get form(): FormGroup {
    return this.ferramenta?.form
  }

  get cards(): Card[] {
    return this.ferramenta.cards
  }

  get infos(): Infos | undefined {
    return this.ferramenta.infos
  }

  get tableConfig(): TableConfig | undefined {
    return this.ferramenta.tableConfig
  }

  isDisabled(action: Action): boolean {
    if (action == 'salvar' && this.currentAction == 'visualizar') return true;

    // if (action == 'incluir' && this.currentAction == 'editar') return true;
    if (['incluir','editar', 'excluir'].includes(action) && this.currentAction == 'incluir') return true;
    return ['incluir', 'editar', 'excluir'].includes(action) && this.currentAction == 'editar'
  }

  /**
   * Dispacaha uma evento para alterar a ação
   */
  changeAction(action: Action): void {
    this.store.dispatch(fromStore.setFerramentaAction({ action }))
    console.log('Alterou em changeAction', action)
  }

  /**
   * Prepara o formulário para o modo de visualização
   */
  async visualizar() {
    await this.fillForm();

    this.form.disable();
  }

  /**
   *
   */
  async incluir(): Promise<void> {

    const data = await this.toolService.data()

    if (data != this.form.value && Object.values(this.form.controls).every(control => !control.pristine)) {
      const confirmation = await firstValueFrom(this.modalService.addModal(ConfirmationComponent))
      if (!confirmation) return;
    }

    await this.resetForm()

    await this.enableForm();

    // this.form.get('cpId')?.disable({ emitEvent: false })
    // this.store.dispatch(fromStore.clearFerramentaData({ ferramenta: +this.ferramenta.name }))


  }

  /**
   *
   */
  async editar(): Promise<void> {
    if (this.currentAction == 'incluir' && Object.values(this.form.controls).every(control => !control.pristine)) {
      const confirmation = await firstValueFrom(this.modalService.addModal(ConfirmationComponent))

      if (!confirmation) return;
    }

    await this.fillForm();

    this.enableForm();

    this.ferramenta.infos?.rows[0].forEach(field => this.form.get(field.control)?.disable())
  }

  /**
   *
   */
  async salvar(): Promise<void> {
    if (this.ferramenta.payload) {

      this.store.dispatch(fromStore.upsertFerramentaData({
        upsertable: {
          upsertEndpoint: this.ferramenta.upsertEndpoint!,
          data: this.ferramenta.payload,
          method: this.ferramenta.method
        }
      }))

      return
    }

    if (this.ferramenta.upsertEndpoint) {

      const fields = this.service.fields(this.cards);
      const tables = this.service.tables(this.cards);

      // console.table(fields);

      let obj: GenericObject = {}

      fields
        .filter((field: Field) => {
          const value = this.form.get(field.control)?.value

          if (field.type == 'search') {
            // console.warn('barrando', field.control, value)
            return typeof value == 'object' ? !!value?.value : value
          }

          return value === 0
            ? true
            : !!this.form.get(field.control)?.value
        })
        .forEach((field: Field) => {

          let path = field.fullpath ?? field.control;
          let value = this.form.get(field.control)?.value?.value ?? this.form.get(field.control)?.value;

          if (field.type === 'search' && typeof value == 'object' && !value.value) {
            // path = `${path}.${field.primaryKey}`
            value = null;
            path = path.split('.')[0]
          }

          _.set(obj, path, value);
        });

      for (const table of tables) {
        if (!table.observable || !table.tableConfig?.collection) return

        let collection = await firstValueFrom(table.observable(this.store))

        collection = _.clone(collection).map(item => {
          item = _.clone(item)

          if (typeof item[table.tableConfig!.itemKey] === 'string') {
            item[table.tableConfig!.itemKey] = undefined
          }

          return item
        })

        _.set(obj, table.tableConfig.collection, collection)
      }

      this.store.dispatch(fromStore.upsertFerramentaData({
        upsertable: {
          upsertEndpoint: this.ferramenta.upsertEndpoint,
          data: obj
        }
      }))

      return
    }
  }

  /**
   *
   */
  async cancelar(): Promise<void> {
    const data = await this.toolService.data();

    console.log('Ação dentro de cancelar: ', this.currentAction)

      // if (this.currentAction === 'incluir') {
      //   console.log('Ação dentro de incluir: ', this.currentAction);

      //   setTimeout(() => {
      //     this.incluir();
      //   }, 500);
      // }

      // if (this.currentAction === 'incluir') {
      //   console.log('Ação dentro de incluir: ', this.currentAction);

      //   setTimeout(() => {
      //     this.incluir();
      //   }, 500);
      // }


    if (this.currentAction == 'visualizar') {
      console.log('Ação dentro de visualizar: ', this.currentAction);
    }

    if (this.currentAction == 'editar') {
      if (this.form.value != data) {
        const confirmation = await firstValueFrom(this.modalService.addModal(ConfirmationComponent))

        if (!confirmation) return;
      }

      return;
    }


    this.form.disable({ emitEvent: false })

    // await this.resetForm()

    await this.fillForm()
  }

  /**
   *
   */
  async excluir(): Promise<void> {

    if (!this.ferramenta.excludeEndpoint) return;

    const confirmation = await firstValueFrom(this.modalService.addModal(ConfirmationComponent, {
      title: 'Confirmar exclusão?',
      message: this.messages.delete
    }))

    if (!confirmation) return;

    const tool = this.toolService.tool!;
    const data = await firstValueFrom(this.store.select(fromStore.selectFerramentaData));

    await this.store.dispatch(fromStore.deleteFerramentaData({
      deletable: {
        endpoint: this.ferramenta.excludeEndpoint,
        id: data[tool.primaryKey!]
      }
    }))

    this.router.navigate(['tools', `fer-${tool.tool[0]}`])
  }

  /**
   *
   */
  public async fillForm(): Promise<void> {
    if (this.currentAction != 'cancelar') {
      const data = await this.toolService.data();

    const cards = this.cards
      .filter(item => !item.hasOwnProperty('unfillable') && item != this.infos)
      .reduce((a, b) => [...a, b], [] as Card[])

    const infos = this.cards
      .filter(item => item != this.infos)[0]?.rows?.flat();

    if (this.infos && infos) {
      infos.forEach(field => this.form.get(field['control'])?.patchValue(this.infos?.data[field['control']], { emitEvent: field['type'] === 'search' }))
    }

    this.service.fields(cards)
      .filter(field => !field.hasOwnProperty('unfillable') && field.control && field.type !== 'button')
      .forEach(field => {
        const control: AbstractControl = this.form.get(field.control)!

        // let value: any = 'fullpath' in field ? flatData[field.fullpath!] : flatData[field?.control]
        let value: any = _.get(data, field.fullpath ?? field?.control);

        if (field.type == 'search') {
          value = {
            label: _.get(data, field.valueKey),
            value: _.get(data, field.primaryKey)
          }
        }

        if (!control || (typeof value != 'number' && !value) || (typeof value == 'string' && value == " ")) {
          return;
        };

        if (this.utils.isDateValid(value)) {
          value = format(parseISO(value), 'yyyy-MM-dd')
        }

        control.patchValue(value, { emitEvent: field.type == 'search' })
      });
    }
  }

  /**
   *
   */
  async resetForm(): Promise<void> {
    const tables = this.service.tables(this.cards);
    const cards = this.cards.filter(item => item != this.infos).reduce((a, b) => [...a, b], [] as Card[])

    const infoControls = this.infos?.rows.flat().map(row => row.control) || []

    this.service.fields(cards)
      .filter(field => field.type != 'button')
      .filter(field => !infoControls.includes(field.control))
      .forEach(field => {
        if (field.type == 'search') {
          this.form.get(field.control)?.patchValue({ label: '', value: '' })
        } else {
          this.form.get(field.control)?.patchValue(null)
        }
      })
  }

  async enableForm() {
    const fields = this.service.fields(this.cards)
    fields.filter(field => !field.disabled).forEach((field: Field) => this.form.get(field.control)?.enable({ emitEvent: false }));
  }

}
