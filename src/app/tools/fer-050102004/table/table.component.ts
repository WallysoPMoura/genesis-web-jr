import { Component, EventEmitter, Input, OnInit, Output, QueryList, ViewChildren } from '@angular/core';
import { TableActionEvent } from 'src/app/@core/intefaces/emissions.interface';
import { DomSanitizer } from '@angular/platform-browser';
import { ApiService } from 'src/app/@core/services/api.service';
import { Pagination } from 'src/app/@core/intefaces/api/pagination.interface';
import { Condicao, Filter, FiltrosGenericosList } from 'src/app/@core/intefaces/filter.interface';
import { FormBuilder, FormGroup } from '@angular/forms';
import { catchError, debounceTime, switchMap, take, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { Router } from '@angular/router';
import { HotToastService } from '@ngneat/hot-toast';
import { Items } from 'src/app/@core/intefaces/dropdown';
import { SearchModalComponent } from 'src/app/@theme/components/search-modal/search-modal.component';
import { SimpleModalService } from 'ngx-simple-modal';
import { CobSharedService } from 'src/app/@core/services/shared/cob-shared.service';

@Component({
  selector: 'ge-table-050102004',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class Table050102004Component implements OnInit {

  data: any;
  @Input() id:number=0;
  @Output() onEvent = new EventEmitter<TableActionEvent>();
  @ViewChildren('tableRow') tableRows!: QueryList<any>;
  @Output() incluir = new EventEmitter<void>();
  form!: FormGroup;

  loading: boolean = true;

  pagination!: Pagination<any>;
  currentPage: number = 0;
  pageSize: number = 10;
  isFormReset: boolean = false;
  filtros: FiltrosGenericosList = {  filtrosGenericosList: [], size: this.pageSize, page: this.currentPage  };

  constructor(
    private sanitizer: DomSanitizer,
    private service: ApiService,
    private fb: FormBuilder,
    private router: Router,
    private cobSharedService: CobSharedService,
    private toast: HotToastService,
    private modal:SimpleModalService
  ) {
    this.form = this.fb.group({
      ctaTipoConta:[null],
      consulta:[null],
      consultaInput:[null],
      tpDt:[null],
      tpSt:[null],
      dtInicial:[null],
      dtFinal:[null],
      ctaIdPessoaCadpessoasResumido:this.fb.group({
        cpId:[null],
        cpRazaoSoc:[null]
      })

    })
  }

  ngOnInit(): void {
    this.getContas().subscribe();
  }


  getContas(): Observable<any> {
    this.loading = true;
    const endpoint = `cadcontasComissoesGetList`;

    const body ={
      ctaId : this.id
    }

    return this.service.post(endpoint, body).pipe(
      switchMap((response) => {
        this.data = response.content;
        this.pagination = response;
        this.loading = false;
        return of(response.content);
      }),
      catchError((error) => {
        this.loading = false;
        this.toast.error(error.error.detail)
        return of([]);
      })
    );
  }


  filtro(search: string): Condicao {
    const filterMapping: { [key: string]: Condicao } = {
      pdId: "=",
      pdMarca: "^^",
      pdNome: "^^",
      pdRefer: "^^",
    };

    return filterMapping[search] || "=";
  }

  rowData(path: string, obj: { [key: string]: any }): any {
    const keys = path.split('.');

    if (keys.length === 1) return this.sanitizer.bypassSecurityTrustHtml(obj[keys[0]]);

    const [currentKey, ...remainingKeys] = keys;
    const nestedObject = obj[currentKey];

    if (nestedObject && typeof nestedObject === 'object') {
      return this.rowData(remainingKeys.join('.'), nestedObject);
    }

    return undefined;
  }

  next(): void {
    if (this.currentPage + 1 < this.pagination.totalPages) {
      this.currentPage++;
      this.getContas().subscribe();
    }
  }

  previous(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.getContas().subscribe();
    }
  }

  changeNumberPerPage(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.pageSize = +selectElement.value;
    this.currentPage = 0;
    this.getContas().subscribe();
  }

  touchtime: number = 0;
  clickDuplo(event: Event, row: number) {
    if (this.touchtime === 0) {
      this.touchtime = new Date().getTime();
    } else {
      if (new Date().getTime() - this.touchtime < 400) {
        this.router.navigate(['/tools/fer-050102001']);
        this.touchtime = 0;
        this.cobSharedService.enviarcob(row);
      } else {
        this.touchtime = new Date().getTime();
      }
    }
  }



  openModal(endpoint: string, label: string, nomeDoCampo?: string, value?: number) {
      const field = {
        label: label,
        endpoint: endpoint,
        nomeDoCampo: nomeDoCampo,
        value: value
      };

      this.modal.addModal(SearchModalComponent, { field })
        .pipe(take(1))
        .subscribe((result) => {
          if (result) {
            this.form.get('ctaIdPessoaCadpessoasResumido')?.patchValue({ ...result });
          }
        })
    }
}
