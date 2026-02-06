import { Observable } from "rxjs";
import { Filter } from "./filter.interface";
import { Items } from "./dropdown";
import { Pagination } from "./api/pagination.interface";

import { Store } from '@ngrx/store';
import * as fromStore from '../../@core/store';
import { FormGroup } from "@angular/forms";
import { GenericObject } from "./generic.interface";

export interface Table {
    setup?: (store: Store<fromStore.AppState>) => void,
    observable: (store: Store<fromStore.AppState>) => Observable<Array<any>>;

    columns: Array<Column>;
    primaryKey?: string;
    valueKey?: string;
    rows?: Array<Row>;
    actions?: Array<'view' | 'edit' | 'delete' | 'doc'>
    search?: TableSearch;
    pagination?: TablePagination;
    action?: string;
    interpreters?: Array<Interpreter>;

    // collection?: string;
    tableConfig?: TableConfig;

    clickRow?: (store: Store<fromStore.AppState>, row: Row, clickType: 'single' | 'double') => void;
    clickAction?: (store: Store<fromStore.AppState>, ...args: any[]) => void;

    loading: (store: Store<fromStore.AppState>) => Observable<boolean>;

    paginationInfo?: (store: Store<fromStore.AppState>) => Observable<Pagination<any> | undefined>;
    updateDirections?: (store: Store<fromStore.AppState>, directions: Direction[]) => void;
    updateFilter?: (store: Store<fromStore.AppState>, filter: Filter) => void;
    next?: (store: Store<fromStore.AppState>) => void;
    previous?: (store: Store<fromStore.AppState>) => void;
    changePageSize?: (store: Store<fromStore.AppState>, size: number) => void;
}

export interface Column {
    identifier: string;
    title: string;
    hidden?: true;
}

export interface Direction {
    identifier: any;
    direction: 'asc' | 'desc';
}

export interface Row {
    [field: string]: any;
}

export interface TableSearch {
    type?: 'column' | 'all',
    active: boolean,
    placeholder?: string
}

export interface TablePagination {
    type: 'none' | 'array' | 'api',
    numberPerPage: number
}

export type Interpreter = {
    column: string;
    type: string
} & (SelectInterpreter | DateInterpreter | FileInterpreter)

export type SelectInterpreter = {
    type: 'select';
    items: Items;
}

export type DateInterpreter = {
    type: 'date';
    format: 'DD/MM/yyyy'
}

export type FileInterpreter = {
    type: 'file'
}

/**
 * Configuração básica de tabela de ferramenta
 */
export type TableConfig = {


    /**
     * A chave primaria dos registros da tabela
    */
    itemKey: string;

    /**
     *
    */
    // saveEndpoint: string;

    /**
     * O nome da coleção
     */
    collection: string;
}

/**
 * Interface implementada se a ferramenta possui uma tabela.
 */
export type IncludesTable = {

    // tableConfig: TableConfig

    /**
     *
    */
    next: (form: FormGroup) => void;

    /**
     *
    */
    update: (data: GenericObject) => void;

    /**
     *
    */
    create: (data: GenericObject) => void;

    /**
     *
    */
    data: (form: FormGroup) => GenericObject
}
