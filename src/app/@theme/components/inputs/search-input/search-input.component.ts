import { Component, EventEmitter, HostBinding, Input, OnInit } from '@angular/core';
import { AbstractControl, FormGroup } from '@angular/forms';
import { SimpleModalService } from 'ngx-simple-modal';
import { Field, SearchType } from 'src/app/@core/intefaces/fomulario';
import { FieldService } from 'src/app/@core/services/field.service';
import { SearchModalComponent } from '../../search-modal/search-modal.component';
import { Item } from 'src/app/@core/intefaces/dropdown';
import { Subject, Subscription, debounceTime, filter, tap } from 'rxjs';
import { ApiFormService } from 'src/app/@core/services/api-form.service';

@Component({
  selector: 'ge-search-input',
  templateUrl: './search-input.component.html',
  styleUrls: ['./search-input.component.scss']
})
export class SearchInputComponent implements OnInit {

  @Input('field') field!: Field
  @Input('form') form!: FormGroup

  @Input('event') event!: EventEmitter<any>;

  searchSubject = new Subject<any>();

  selected?: Item;
  focus: boolean = false;
  error: boolean = false;

  @HostBinding('class.disabled') get isDisabled() {
    return (this.field.disabled || this.form.disabled) ?? false;
  }

  // @HostListener('click', ['$event'])
  onClick() {
    if (this.field.disabled || this.form.disabled || this.field.type != 'search') return

    this.modalService.addModal(SearchModalComponent, { field: this.field }).pipe(
      filter(data => !!data)
    ).subscribe((data: any) => {
      if (this.field.type != 'search') return
      this.select(data);
    });
  }

  constructor(
    private fieldService: FieldService,
    private modalService: SimpleModalService,
    private formService: ApiFormService
  ) { }

  subscription!: Subscription

  ngOnInit() {
    setTimeout(() => this.selected = this.control.value, 1000);

    this.searchSubject
      .pipe(
        debounceTime(500),
        filter((field: HTMLInputElement) => !!field.value)
      )
      .subscribe((field: HTMLInputElement) => this.handleSearch(field));

    this.control.valueChanges.pipe(
      //Comentado pois o valor dos campos não estavam sendo limpos quando resetava o formulário
      filter(selected => !!selected?.label && !!selected?.value || selected == null),
      tap((selected) => {
        this.selected = selected;
      })
    ).subscribe()
  }

  select(data: any) {
    if (this.field.type != 'search') return

    this.error = false;

    this.selected = {
      value: data[this.field.primaryKey.split('.').pop()!],
      label: data[this.field.valueKey.split('.').pop()!]
    };

    this.event.emit({ origin: 'search', input: this.field.control, data });

    this.form.get(this.field.control)?.patchValue(data[this.field.primaryKey.split('.').pop()!])
  }

  get control(): AbstractControl {
    return this.form.get(this.field.control)!
  }

  get placeholder(): string {
    return this.fieldService.placeholder(this.field)
  }

  get value() {
    return this.form.get(this.field.control)!.value;
  }

  get label(): string {
    return this.field.placeholder ?? (this.field.label || "")
  }

  get selectedLabel(): string {
    return this.selected?.label || ""
  }

  focusIn(event: any) {
    this.focus = true;
    event.target.value = this.selected?.value
  }

  focusout(event: any) {
    const field = this.field as SearchType;

    this.focus = false;

    setTimeout(() => {
      if (!event.target.value) {
        this.select({ [field.primaryKey]: '', [field.primaryKey]: '' })
        return;
      }

      event.target.value = this.selectedLabel;
    });
  }

  handleSearch(element: HTMLInputElement) {
    const field = this.field as SearchType;

    if (!element.value) {
      this.select({ [field.primaryKey]: '', [field.primaryKey]: '' })
      return;
    }

    this.formService.getFerramentaData({
      endpoint: field.endpoint,
      ferramenta: 0,
      field: field.primaryKey,
      value: parseInt(element.value)
    }).subscribe({
      next: (data: any) => {

        if (!data.content.length) {
          this.error = true;
          return;
        }

        element.blur();
        this.select(data.content[0])
      },
      error: () => {
        this.error = true;
      }
    })
  }

}
