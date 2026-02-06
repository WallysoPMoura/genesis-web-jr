import { Component, Input, OnInit } from '@angular/core';
import { SimpleModalComponent } from 'ngx-simple-modal';
import { Subject, debounceTime } from 'rxjs';
import { Row } from 'src/app/@core/intefaces/tabela';

import { Condicao, Filter, FiltrosGenericosList } from 'src/app/@core/intefaces/filter.interface';
import { Pagination } from 'src/app/@core/intefaces/api/pagination.interface';
import { Items } from 'src/app/@core/intefaces/dropdown';
import { PESSOAS } from 'src/app/@core/items/items';
import { ApiService } from 'src/app/@core/services/api.service';

@Component({
  selector: 'ge-modal-viwer',
  templateUrl: './modal-viwer.component.html',
  styleUrls: ['./modal-viwer.component.scss']
})
export class ModalViwerComponent extends SimpleModalComponent<{ field: any }, any> implements OnInit {


  @Input() field!: {
    label: string;
    endpoint: string;
    filterName?: string,
    itensName: string[],
    pessoaId: number
  };

  data: any = [];
  pagination!: Pagination<any>;
  currentPage: number = 0;
  filtros: FiltrosGenericosList = { filtrosGenericosList: [] };
  pageSize: number = 5;
  id: string = '';
  name: string = '';
  touchtime: number = 0;
  condicao: Condicao = "^^";
  disabled = true;

  columns = [
    { identifier: '', title: 'Identificador' },
    { identifier: '', title: 'Nome' }
  ]



  constructor(private service: ApiService) {
    super();
  }


  ngOnInit(): void {
    this.setup();
  }



  private setup() {
    const endpoint = `${this.field.endpoint}?size=${this.pageSize}&page=${this.currentPage}`;
    this.filtros = { page: this.currentPage, size: this.pageSize, filtrosGenericosList: [] };

    if(!this.field.pessoaId){
      return;
    }

    this.filtros.filtrosGenericosList.push({ nomeDoCampo: this.field.filterName, condicao: "=", valor: this.field.pessoaId } as Filter);

    this.service.post(endpoint, this.filtros).subscribe({
      next: (response: any) => {
        this.data = response.objeto.content;
        this.pagination = response.objeto;

        if (this.data.length > 0 && this.field.itensName?.length) {
          this.columns = this.field.itensName.map(nomeCampo => ({
            identifier: nomeCampo,
            title: nomeCampo.slice(2)
          }));

        }
      },
      error: () => { }
    });
  }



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

}
