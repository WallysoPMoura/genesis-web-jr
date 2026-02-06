import { Component, EventEmitter, HostBinding, Input, OnInit, Output, forwardRef } from '@angular/core';
import { AbstractControl, ControlValueAccessor, NG_VALUE_ACCESSOR, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'ge-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true
    }
  ]
})
export class SelectComponent implements OnInit, ControlValueAccessor {

  @Output('selectedChange') selectedChange = new EventEmitter<any>();

  @Input() id: string | undefined;
  @Input() label: string = '';
  @Input() placeholder: string | undefined;
  @Input() options: Array<any> = [{ label: 'Adicione sua opção', value: null }];
  @Input() defaultSelected: any | undefined;
  @Input() size: number | undefined = 1;
  @Input() disabled: boolean = false;
  @Input() required: boolean = false;

  @Input() labelField: string = 'label';
  @Input() valueField: string = 'value';
  @Input() sendFullObject: boolean = false;
  @Input() fullObjectValueField: string = 'crtId';
  @Input() fullObjectLabelField: string = 'crtNome';


  active: boolean = false;
  selected: any | undefined;
  public expanded: boolean = false;

  @HostBinding('class') get sizeClass() {
    return `sz-${this.size}`;
  }

  onChange: any = () => {};
  onTouched: any = () => {};

  constructor() { }

  ngOnInit(): void {
    if (this.defaultSelected) {
      this.select(this.defaultSelected);
    }
  }

  get displayInfo() {
    return this.selected ? this.selected[this.labelField] : this.placeholder;
  }

select(data: any) {
  this.selected = data;

  const payload = this.sendFullObject
    ? { [this.fullObjectValueField]: data.value, [this.fullObjectLabelField]: data.label }
    : data[this.valueField];

  this.onChange(payload);
  this.selectedChange.emit(payload);
}


  writeValue(value: any): void {
    if (value !== undefined) {
      if (this.sendFullObject) {
        this.selected = this.options.find(option => option[this.valueField] === value[this.valueField]) || undefined;
      } else {
        this.selected = this.options.find(option => option[this.valueField] === value) || undefined;
      }
    }
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  validate(control: AbstractControl): ValidationErrors | null {
    if (this.required && !this.selected) {
      return { required: true };
    }
    return null;
  }
}
