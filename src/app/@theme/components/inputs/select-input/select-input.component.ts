import { Component, ElementRef, HostListener, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms'
import { Item } from 'src/app/@core/intefaces/dropdown';
import { Field } from 'src/app/@core/intefaces/fomulario';
import { FieldService } from 'src/app/@core/services/field.service';

import { Store } from '@ngrx/store';
import * as fromStore from '../../../../@core/store';

@Component({
  selector: 'ge-select-input',
  templateUrl: './select-input.component.html',
  styleUrls: ['./select-input.component.scss'],
})
export class SelectInputComponent implements OnInit {

  @Input('field') field!: Field
  @Input('form') form!: FormGroup

  @HostListener('document:click', ['$event'])
  clickout(event: any) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.expanded = false;
    }
  }

  public expanded: boolean = false;

  constructor(
    private elementRef: ElementRef,
    private fieldService: FieldService,
    public store: Store<fromStore.AppState>
  ) {
    // 
  }

  ngOnInit(): void {
    if (this.field.type == 'select' && 'endpoint' in this.field) {
      this.store.dispatch(fromStore.getDropboxItems({ endpoint: this.field.endpoint! }))
    }

    if (this.defaultValue) this.select(this.defaultValue)
  }

  get placeholder(): string {
    return this.fieldService.placeholder(this.field)
  }

  get defaultValue(): any {
    return this.field.default ?? ''
  }

  expand(): void {
    if (this.field.disabled || this.form.disabled) return;
    this.expanded = !this.expanded
  }

  select(item: Item): void {
    this.expanded = false;
    this.form.controls[this.field.control].setValue(item.value);
  }

  value(data: Array<Item>): string {
    return data.find(item => item.value === this.form.get(this.field.control)!.value)?.label ?? ''
  }

}
