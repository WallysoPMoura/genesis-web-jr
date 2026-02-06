import { Component, Input, OnInit } from '@angular/core';
import { SimpleModalComponent } from 'ngx-simple-modal';
import { Subject, debounceTime } from 'rxjs';

import { Condicao, FiltrosGenericosList } from 'src/app/@core/intefaces/filter.interface';
import { Pagination } from 'src/app/@core/intefaces/api/pagination.interface';
import { Items } from 'src/app/@core/intefaces/dropdown';
import { PESSOAS } from 'src/app/@core/items/items';
import { ApiService } from 'src/app/@core/services/api.service';
import { Row } from 'src/app/@core/intefaces/tabela';

@Component({
  selector: 'in-search-modal',
  templateUrl: './search-modal.component.html',
  styleUrls: ['./search-modal.component.scss']
})
export class SearchModalComponent extends SimpleModalComponent<{ field: any }, any> implements OnInit {


  @Input() field!: any;
  data: any = [];
  pagination!: Pagination<any>;
  currentPage: number = 0;
  filtros: FiltrosGenericosList = { filtrosGenericosList: [] };
  pageSize: number = 5;
  id: string = '';
  name: string = '';
  touchtime: number = 0;
  nomeDoCampo: any = null;
  value: string = '';
  condicao: Condicao = "^^";
  disabled = true;
  private searchSubject = new Subject<void>();

  search = [
    { label: 'Código', value: '' },
    { label: 'Nome', value: '' }
  ];
  columns = [
    { identifier: '', title: 'Identificador' },
    { identifier: '', title: 'Nome' }
  ]


  constructor(private service: ApiService) {
    super();
  }


  ngOnInit(): void {
    this.setupTime();
    this.setup();
  }

  setupTime() {
    this.searchSubject.pipe(debounceTime(500)).subscribe(() => {
      if (this.nomeDoCampo || this.nomeDoCampo && this.value) {
        this.disabled = false;
        this.currentPage = 0;
        this.setup();
      } else {
        this.data = [];
      }
    });
  }
  fieldChange(): void {
    this.searchSubject.next();
  }

  optionsPessoa: Items = PESSOAS;
  //Lógica click duplo
  click(event: Event, row: Row) {
    if (this.touchtime === 0) {
      this.touchtime = new Date().getTime();
    } else {
      if (new Date().getTime() - this.touchtime < 400) {
        this.doubleClick(row);
        this.touchtime = 0;
      } else {
        this.touchtime = new Date().getTime();
      }
    }
  }
  doubleClick(row: Row) {
    this.result = row;
    this.close();
  }


  private setup() {
    const endpoint = `${this.field.endpoint}?size=${this.pageSize}&page=${this.currentPage}`;

    this.filtros = { page: this.currentPage, size: this.pageSize, filtrosGenericosList: [] };

    const campo = this.nomeDoCampo || "";
    this.condicao = campo.includes('Id') ? "=" : "^^";

    this.filtros.filtrosGenericosList.push({ nomeDoCampo: campo, condicao: this.condicao, valor: this.value });


    if (this.field.nomeDoCampo || this.field.value) {
      const campoValue = this.field.nomeDoCampo;
      const condicao: Condicao = "=";
      const fil = { nomeDoCampo: campoValue, condicao: condicao, valor: this.field.value };
      this.filtros.filtrosGenericosList.push(fil);

    }


    const ultimoFiltro = this.filtros.filtrosGenericosList.at(-1);

    const body = {
      [ultimoFiltro!.nomeDoCampo]: ultimoFiltro!.valor
    };

    this.service.post(endpoint, body).subscribe({
      next: (response: any) => {
        this.data = response.content;
        this.pagination = response;

        if (this.data.length > 0) {
          const obj = this.data[0];

          const keys = Object.keys(obj).filter(key =>
            obj[key] !== null &&
            typeof obj[key] !== 'object'
          );


          this.columns = this.columns.map(column => {
            if (column.title === 'Identificador') {
              const idKey = keys.findIndex(key => /Id$/.test(key));
              column.identifier = keys[idKey];
            } else if (column.title === 'Nome') {
              const index = keys.findIndex(key => key.toLowerCase().includes('nome') || key.toLowerCase().includes('razaosoc'));
              if (index === -1) {
                const index = keys.findIndex(key => key.toLowerCase().includes('obs'));
                column.identifier = keys[index];
              } else {
                column.identifier = keys[index];
              }

            }
            return column;
          });

          this.search = this.search.map(search => {
            if (search.label === 'Código') {
              const index = keys.findIndex(key => key.toLowerCase().includes('id'));
              search.value = keys[index];
            } else if (search.label === 'Nome') {
              const index = keys.findIndex(key => key.toLowerCase().includes('nome'));
              search.value = keys[index];
            }
            return search;
          });
        }
      },
      error: () => { }
    });
  }

  /*
  search anterior caso dê merda no futuro
  this.search = this.search.map(search => {
    if (search.label === 'Código') {
      const idKey = keys.find(key => key.toLowerCase().includes('id'));
      search.value = idKey || keys[0];
    } else if (search.label === 'Nome') {
      const nomeKey = keys.find(key => key.toLowerCase().includes('nome'));
      search.value = nomeKey || keys[1];
    }
    return search;
  });
}
},
error: () => { }
});
}
*/

  next(): void {
    if (this.currentPage + 1 < this.pagination.totalPages) {
      this.currentPage++;
      this.setup();
    }
  }

  previous(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.setup();
    }
  }

  changeNumberPerPage(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.pageSize = +selectElement.value;
    this.currentPage = 0;
    this.setup();
  }

  /*
  ANTIGO
  @Input() field!: Field;
  @Input() loading: boolean = false;

  @ViewChild('tableComponent') tableComponent!: TableComponent;

  searchSubject = new Subject<any>();

  table!: Table

  constructor(private store: Store<fromStore.AppState>) {
    super();
  }

  ngOnInit(): void {
    this.setup()
  }

  clickRow(value: Row, clickType: 'single' | 'double') {
    if (clickType == 'single') return

    this.result = value;
    this.close()
  }

  handlerSubject() {
    this.searchSubject
      .pipe(debounceTime(500))
      .subscribe((field: HTMLInputElement) => this.handleTable(field));
  }

  handleTable(field: HTMLInputElement) {
    if (!field.value.length) {
      this.tableComponent.filteredRows = null;
      return;
    }

    const filteredRows = this.tableComponent.table.rows?.filter((row: Row) => {
      return Object.values(row).some((value: any) => {
        return value.toString().toLowerCase().includes(field.value.toLowerCase());
      });
    }) || [];

    this.tableComponent.filteredRows = filteredRows;
  }

  private setup() {
    if (this.field.type != 'search') return

    this.store.dispatch(fromStore.setEndpoint({ endpoint: this.field.endpoint }))
    this.store.dispatch(fromStore.getTableData())

    this.table = {
      observable: (store) => store.pipe(select(fromStore.selectPesquisaTableData)),
      paginationInfo: (store) => store.pipe(select(fromStore.selectPesquisaTablePagination)),
      loading: (store) => store.pipe(select(fromStore.selectPesquisaTableLoading)),
      next: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: 1 })),
      previous: (store) => store.dispatch(fromStore.setPesquisaTablePage({ page: -1 })),
      changePageSize: (store, size) => store.dispatch(fromStore.setPesquisaTableSize({ size })),
      updateFilter: (store, filter) => store.dispatch(fromStore.setPesquisaTableFilter({ filter })),
      clickRow: (store, row, clickType) => this.clickRow(row, clickType),

      primaryKey: this.field.primaryKey,
      valueKey: this.field.valueKey,
      search: this.field.search,
      columns: this.field.columns,
    }
  }
*/
}
