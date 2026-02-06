import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { API_Pessoa } from '../intefaces/api/pessoas.interface';
import { ComboItem } from '../intefaces/api/pessoasList.interface';
import { UtilsService } from './utils.service';
import { Pagination, PaginationRequest, SearchPaginationRequest } from '../intefaces/api/pagination.interface';
import { FerramentaFilter } from '../intefaces/ferramenta-filter.interface';
import { GenericObject } from '../intefaces/generic.interface';
import { getFerramentaDataError } from '../store';
import { Filter, FiltrosGenericosList } from '../intefaces/filter.interface';
import { Item } from '../intefaces/dropdown';
import { Upsertable } from '../intefaces/upsert';
import { Response } from '../intefaces/response.interface';
import { DeletableFerramentaData } from '../intefaces/ferramenta-delete.interface';

@Injectable({
  providedIn: 'root'
})
export class ApiFormService {

  constructor(private api: ApiService, private utils: UtilsService) { }

  getPessoas(payload: PaginationRequest, filter: Filter | undefined): Observable<Pagination<API_Pessoa>> {
    const params = this.utils.toParams(payload)

    // filter = {
    //   condicao: "<>",
    //   nomeDoCampo: "cpId",
    //   valor: 3
    // }

    return this.api.post(`cadpessoasGetPage?${params}`, !!filter ? filter : { filtrosGenericosList: undefined })
      .pipe(map(response => response.objeto))
  }

  /**
   *
   */
  getPessoasPaginated(payload: PaginationRequest): Observable<Pagination<API_Pessoa>> {
    // Payload convertido em query params
    const params = this.utils.toParams(payload)

    return this.api.post(`cadpessoasGetPage?${params}`, []).pipe(
      map(response => response.objeto)
    )
  }

  /**
   *
   */
  storePessoa(pessoa: Partial<API_Pessoa>): Observable<any> {
    return this.api.put('cadpessoasSaveUpdate', pessoa).pipe(
      map(response => response)
    )
  }

  /**
   *
   */
  getPessoasCombox(): Observable<Array<ComboItem>> {
    return this.api.post('cadpessoasGetListParaCombobox', []).pipe(
      map(response => this.utils.toArray(response))
    );
  }

  /**
   *
   */
  /*
  getFer018(id: number): Observable<API_Fer018> {
    return this.api.get('fer-020101001', { cpId: id }).pipe(
      map(response => response.shift() as API_Fer018)
    );
  }
    */

  getFerramentaData(filter: FerramentaFilter): Observable<GenericObject | Array<GenericObject>> {
    return this.api.post(`${filter.endpoint}`, filter.field ? [{ nomeDoCampo: filter.field, condicao: "=", valor: filter.value }] : []).pipe(
      map((response: any[]) => {
        if (!response) return of(getFerramentaDataError({ error: 'Not found' }))

        if (filter.isArray) return response

        if (response instanceof Array) return response[0];

        return response;
      }),
    )
  }

  deleteFerramentaTableData(tool: DeletableFerramentaData): Observable<any> {
    return this.api.delete(`${tool.endpoint}/${tool.id}`, []).pipe(
      map(response => {
        if ('error' in response) {
          throw new Error(response.error)
        }
        return response
      })
    );
  }

  upsertFerramentaData(upsertable: Upsertable): Observable<Response> {
    if (upsertable.method) {
      return this.api.post(upsertable.upsertEndpoint, upsertable.data).pipe(
        map(response => {
          if ('error' in response) {
            throw new Error(response.error)
          }

          return response
        })
      )
    }

    return this.api.put(upsertable.upsertEndpoint, upsertable.data).pipe(
      map(response => {
        if ('error' in response) {
          throw new Error(response.error)
        }

        return response
      })
    )

    return this.api.request(upsertable.method ?? 'PUT', upsertable.upsertEndpoint, upsertable.data, { "Content-Type": 'multipart/form-data' }).pipe(
      map(response => {
        if ('error' in response) {
          throw new Error(response.error)
        }

        return response
      })
    )

  }

  getPesquisaTableData(request: SearchPaginationRequest): Observable<Pagination<any>> {
    const params = this.utils.toParams({ size: request.size, page: request.page })
    return this.api.post(`${request.endpoint}?${params}`, !!request.filter ? [request.filter] : []).pipe()
  }

  getDropboxItems(endpoint: string): Observable<Array<Item>> {
    // cadredeSocialGetListParaCombobox
    return this.api.post(endpoint, []).pipe(
      map(items => items.map((item: GenericObject) => ({ value: item['id'], label: item['name'] })) as Array<Item>)
    )
  }

  getCnpj(cnpj: string): Observable<any> {
    return this.api.get(`dadosAtravesDoCnpj`, { cnpj }).pipe(
      map(response => response),
      catchError((error: any) => throwError(() => error))
    );
  }

}
