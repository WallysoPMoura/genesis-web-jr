import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, QueryList, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable, Subject, debounceTime, filter, of, tap } from 'rxjs';
import { Field } from 'src/app/@core/intefaces/fomulario';
import { Column, Row, Direction, Table } from 'src/app/@core/intefaces/tabela';
import { takeUntilDestroyed } from 'src/app/shared/utils';

import { Store, select } from '@ngrx/store';
import * as fromStore from '../../../@core/store';
import { TableActionEvent } from 'src/app/@core/intefaces/emissions.interface';
import { Action } from 'src/app/@core/enums/action-enum';
import * as _ from 'lodash';
import * as moment from 'moment'
import { UtilsService } from 'src/app/@core/services/utils.service';

import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'ge-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent implements OnInit {

  comparacaoDeIgualdade = ['']

  form: FormGroup = this.formBuilder.group({
    filter: ['cpRazaoSoc', Validators.required],
    search: [{ value: null, disabled: false }, Validators.required],
    condition: this.comparacaoDeIgualdade
  });

  @Input() table!: Table;
  @Output() onEvent = new EventEmitter<TableActionEvent>();
  @ViewChildren('tableRow') tableRows!: QueryList<any>

  loading: boolean = true;

  currentPage: number = 1;

  directions: Direction[] = [];
  filteredRows: Array<Row> | null = null;

  searchSubject = new Subject<any>();

  currectAction!: Action

  constructor(
    private formBuilder: FormBuilder,
    public store: Store<fromStore.AppState>,
    private detectRef: ChangeDetectorRef,
    private utils: UtilsService,
    private sanitizer: DomSanitizer
  ) { }

  ngOnInit(): void {
    if (this.table.setup) this.table.setup(this.store)

    this.loadTableData()
    this.subscribeToFormChanges()

    this.store.pipe(
      select(fromStore.selectAction),
      tap(action => this.currectAction = action)
    ).subscribe()

    this.setInitialCondition();
    this.detectRef.detectChanges();
  }

  get selectField(): Field {
    return {
      control: 'filter',
      type: 'select',
      label: 'Consultar por:',
      size: 4,
      items: () => of(this.table.columns?.map(column => ({
        label: column.title,
        value: column.identifier
      })) || [])
    };
  }  

  get numberPerPage(): number {
    return this.table.pagination?.numberPerPage || 10;
  }

  get rows(): Array<Row> {
    return this.table.rows || []
    // return this.table.rows?.slice((this.currentPage - 1) * (this.numberPerPage || 10), this.numberPerPage * this.currentPage) || [];
  }

  get pageLength(): number {
    return Math.ceil(this.table.rows?.length || 0 / this.numberPerPage) || 1;
  }

  get columns(): Column[] {
    return this.table.columns.filter(column => !column.hidden)
  }

  setInitialCondition() {
    const formValue = this.form.value;
    if (formValue.filter === 'cpRazaoSoc') {
      this.comparacaoDeIgualdade = ['<<'];
      this.form.patchValue({ condition: '<<' });
    }
  }
  

  columnDirection(column: Column): 'asc' | 'desc' | 'none' {
    const orderedColumn = this.directions.find(item => item.identifier === column.identifier);

    return orderedColumn?.direction || 'none';
  }

  //Order by column
  orderByColumn(column: Column) {
    // Procura a direção com o mesmo identificador
    let direction: Direction | undefined = this.directions.find(col => col.identifier === column.identifier)

    if (!direction) {
      // Se não encontrar...
      // Crie uma nova e adiciona ao array
      this.directions.push({ identifier: column.identifier, direction: 'asc' })
    } else {
      // Se existir

      if (direction.direction === 'desc') {
        this.directions = this.directions.filter(o => o.identifier !== column.identifier)

        // E se for decrescente, remove essa coluna da array de direções
      } else {
        // Remove o elemento
        this.directions = this.directions.filter(o => o.identifier !== column.identifier)

        // E adiciona de volta co a direção invertida
        this.directions.push({ identifier: column.identifier, direction: direction.direction == 'asc' ? 'desc' : 'asc' })
      }
    }

    if (this.table.updateDirections) this.table.updateDirections(this.store, [...this.directions])
  }

  changeNumberPerPage(event: any) {
    const value = parseInt((<HTMLInputElement>event.target).value)

    if (this.table.changePageSize) return this.table.changePageSize(this.store, value)

    this.table.pagination!.numberPerPage! = value;

    this.currentPage = 1;
    this.filteredRows = this.rows;
  }

  next() {
    if (this.table.next) return this.table.next(this.store)

    this.currentPage++;
    this.filteredRows = this.rows;
  }

  previous() {
    if (this.table.previous) return this.table.previous(this.store)

    this.currentPage--;
    this.filteredRows = this.rows;
  }

  loadTableData() {
    if (this.table?.rows) return this.rowsHandler()

    // if (this.table.fromArray) return this.arrayHandler()
    this.observableHandler()
  }

  onClickAction() {
    if (this.table?.clickAction) this.table.clickAction(this.store)
  }

  onClickRow(row: Row, clickType: 'single' | 'double') {
    if (this.table?.clickRow) this.table.clickRow(this.store, row, clickType)!;

    if (this.table.clickAction) this.table.clickAction(row['cpId'])
  }

  rowsHandler() {
    this.filteredRows = this.rows;
  }

  observableHandler() {
    if (!this.table.observable) return

    this.table.observable(this.store).pipe(
      takeUntilDestroyed(this),
      // filter((data: any) => data?.length),
      tap(rows => {
        if (!rows?.length) {
          this.filteredRows = []
          return
        }

        if (!this.table.interpreters) {
          this.filteredRows = rows
          return;
        }

        rows = _.cloneDeep(rows)

        this.table.interpreters?.forEach(interpreter => {
          if (interpreter.type === 'date') {
            rows?.forEach((row: any) => row[interpreter.column] = moment(row[interpreter.column]).format(interpreter.format))
          }

          if (interpreter.type === 'select') {
            rows?.forEach((row: any) => row[interpreter.column] = interpreter.items.find((item: any) => item.value == row[interpreter.column])?.label)
          }

          if (interpreter.type === 'file') {
            rows?.forEach((row: any) => {
              // let extension = this.utils.getExtensionFromUrl(row[interpreter.column]);

              let icon = this.utils.getFileIcon(row[interpreter.column] || '');
              const format = this.utils.getFileTypeByExtension(row[interpreter.column]);

              
              if (format != 'Unknown') {
                icon = this.utils.getFileIcon(format);
              }
              
              console.log('Arreia', format, row[interpreter.column], icon)

              // const icon = this.utils.getFileIcon(row[interpreter.column] || '');
              row[interpreter.column] = `<img src="${icon}" style="height: 3rem;">`
            });
          }

        })

        this.filteredRows = rows
      }),
    ).subscribe()
  }

  /**
   * Retorna o valor de uma propriedade aninhada em um objeto, com base em um caminho fornecido.
   * 
   * @example
   * 'cpId' => 1
   * 'cpIdCrtCadcrtResumido.crtId' => 2
   */
  rowData(path: string, obj: { [key: string]: any }): any {
    // Divide o caminho em um array de chaves
    const keys = path.split('.');

    // Se houver apenas uma chave no array, retorna o valor da propriedade correspondente no objeto
    if (keys.length === 1) return this.sanitizer.bypassSecurityTrustHtml(obj[keys[0]])

    // Retira a primeira chave do array e obtém o objeto aninhado correspondente
    const [currentKey, ...remainingKeys] = keys;
    const nestedObject = obj[currentKey];

    // Se o objeto aninhado existir e for do tipo objeto, chama
    // recursivamente a função para obter a próxima propriedade
    if (nestedObject && typeof nestedObject === 'object') {
      return this.rowData(remainingKeys.join('.'), nestedObject);
    }

    // Retorna `undefined` para caminho inválido
    return undefined;
  }

  subscribeToFormChanges() {
    this.form.valueChanges.pipe(
      debounceTime(500)
    ).subscribe((form) => {
      console.log('form', form.filter, form.search, form.condition)
      if (form.filter === 'cpId') {
        this.comparacaoDeIgualdade = ['=']
        form.condition = '='
        this.table.updateFilter
        ? this.table.updateFilter(this.store, { nomeDoCampo: form.filter, valor: form.search, condicao: form.condition })
        : null
      } else if (form.filter === 'cpRazaoSoc') {
        this.comparacaoDeIgualdade = ['<<']
        form.condition = '<<'
        this.table.updateFilter
        ? this.table.updateFilter(this.store, { nomeDoCampo: form.filter, valor: form.search, condicao: form.condition })
        : null
      } else if (form.filter === 'cpCnpjOuCpf') {
        this.comparacaoDeIgualdade = ['=']
        form.condition = '='
        this.table.updateFilter
        ? this.table.updateFilter(this.store, { nomeDoCampo: form.filter, valor: form.search, condicao: form.condition })
        : null
      } else if (form.filter === 'cpFantasia') {
        this.comparacaoDeIgualdade = ['<<']
        form.condition = '<<'
        this.table.updateFilter
        ? this.table.updateFilter(this.store, { nomeDoCampo: form.filter, valor: form.search, condicao: form.condition })
        : null
      } else if (form.filter === 'cpIdLocCadlocResumido.lNome') {
        this.comparacaoDeIgualdade = ['<<']
        form.condition = '<<'
        this.table.updateFilter
        ? this.table.updateFilter(this.store, { nomeDoCampo: form.filter, valor: form.search, condicao: form.condition })
        : null
      } else if (form.filter === 'cpIdLocCadlocResumido.lEstado') {
        this.comparacaoDeIgualdade = ['=']
        form.condition = '='
        this.table.updateFilter
        ? this.table.updateFilter(this.store, { nomeDoCampo: form.filter, valor: form.search, condicao: form.condition })
        : null
      } else { 
        this.comparacaoDeIgualdade = ['<<']
        form.condition = '<<'
        this.table.updateFilter
        ? this.table.updateFilter(this.store, { nomeDoCampo: form.filter, valor: form.search, condicao: form.condition })
        : null
      }
    })
  }

}
