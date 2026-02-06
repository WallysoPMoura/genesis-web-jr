import { Component, EventEmitter, OnInit, Output, QueryList, ViewChildren } from '@angular/core';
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
  selector: 'ge-table-050101001',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class Table050101001Component implements OnInit {

  data: any;
  @Output() onEvent = new EventEmitter<TableActionEvent>();
  @ViewChildren('tableRow') tableRows!: QueryList<any>;
  @Output() incluir = new EventEmitter<void>();
  form!: FormGroup;

  loading: boolean = true;

  pagination!: Pagination<any>;
  currentPage: number = 0;
  pageSize: number = 10;
  isFormReset: boolean = false;
  filtros: FiltrosGenericosList = { filtrosGenericosList: [], size: this.pageSize, page: this.currentPage };

  tpConta: Items = [{ label: 'Receber', value: 0 }, { label: 'Pagar', value: 1 }, { label: 'Todas', value: null }];
  tpDt: Items = [{ label: 'Emissão', value: 'ctaDtEmissao' }, { label: 'Vencimento', value: 'ctaDtVcto' }]
  tpSt: Items = [{ label: 'Pagas/Recebidas', value: 0 }, { label: 'Em Aberto', value: 1 }, { label: 'Todas', value: null }]
  search = [
    { label: 'Núm. Título', value: 'ctaNumdoc' },
    { label: 'Razão Social', value: 'ctaIdVendCadpessoasResumido.cpRazaoSoc' },
    { label: 'Fantasia', value: 'ctaIdVendCadpessoasResumido.cpFantasia' },
    { label: 'Departamento', value: 'ctaIdDptoCaddptoContasResumido.dcNome' },
    { label: 'Centro Custo', value: 'ctaIdCcuCadccuContasResumido.ccNome' },
    { label: 'Plano de Contas', value: 'ctaIdPlanoCtaCadplanoContasResumido.cpcNome' },
    { label: 'Valor do Título', value: 'ctaValor' },
    { label: 'Vendedor/Acessor', value: 'ctaIdVendCadpessoasResumido.cpRazaoSoc' },
  ];



  constructor(
    private sanitizer: DomSanitizer,
    private service: ApiService,
    private fb: FormBuilder,
    private router: Router,
    private cobSharedService: CobSharedService,
    private toast: HotToastService,
    private modal: SimpleModalService
  ) {
    this.form = this.fb.group({
      ctaTipoConta: [null],
      consulta: [null],
      consultaInput: [null],
      tpDt: [null],
      tpSt: [null],
      dtInicial: [null],
      dtFinal: [null],
      ctaIdPessoaCadpessoasResumido: this.fb.group({
        cpId: [null],
        cpRazaoSoc: [null]
      })

    })
  }

  ngOnInit(): void {
    this.getContas().subscribe();
  }

  addFiltro() {
    const f = this.form;

    const filtros: Filter[] = [
      { nomeDoCampo: 'ctaTipoConta', condicao: '=', valor: f.get('ctaTipoConta')?.value },
      { nomeDoCampo: f.get('consulta')?.value, condicao: '^^', valor: f.get('consultaInput')?.value },
      { nomeDoCampo: f.get('tpDt')?.value, condicao: '>', valor: f.get('dtInicial')?.value },
      { nomeDoCampo: f.get('tpDt')?.value, condicao: '<', valor: f.get('dtFinal')?.value },
      { nomeDoCampo: 'ctaSituacao', condicao: '=', valor: f.get('tpSt')?.value },
      { nomeDoCampo: 'ctaIdPessoaCadpessoasResumido', condicao: '=', valor: f.get('ctaIdPessoaCadpessoasResumido.cpId')?.value },
    ];

    // Filtra só os filtros válidos
    this.filtros.filtrosGenericosList = filtros.filter(
      (x) => x.nomeDoCampo && x.valor !== null && x.valor !== undefined && x.valor !== ''
    );

    this.getContas().subscribe();
  }

  getContas(): Observable<any> {
    this.loading = true;
    const endpoint = `cadcontasGetList`;

    return this.service.post(endpoint, {}).pipe(
      switchMap((response) => {

        this.data = response.content;
        this.pagination = response;
        this.loading = false;
        return this.data;
      }),
      catchError((error) => {
        this.loading = false;
        this.toast.error(error.message)
        console.error('Erro ao buscar pessoas:', error);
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
