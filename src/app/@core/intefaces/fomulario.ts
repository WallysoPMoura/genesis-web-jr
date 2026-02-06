import { Observable } from "rxjs";
import { Item } from "./dropdown";
import { Column, Table, TableSearch } from "./tabela";

import { Store } from '@ngrx/store';
import * as fromStore from '../../@core/store';


export type Cards = Array<Card>
export type Columns = Array<Column>
export type Fields = Array<Field>
export type Rows = Array<Fields>
export type Tables = Array<Table>
export type Items = Array<Item>

export type Field = {
    control: string;
    size: number;
    type: string;
} & (ButtonType | CheckboxType | DateType | FileType | MaskType| NumberType | RadioType | SearchType | SelectType | TextType | TextareaType | HiddenType) & Partial<OptionalProperties>


export interface Card {
    select?: Select;
    info?: Card;
    title?: string;
    rows?: Rows
    tables?: Tables;
    unfillable?: true;
}

export interface Infos {
    rows: Rows,
    selector: any;
    data?: any;
}

export interface Select {
    label: string,
    items: Items
}

export type OptionalProperties = {
    label: string;
    default: any
    placeholder: string;
    validators: any[];
    disabled: true;
    unfillable: true;
    fullpath: string;
}

export type ButtonType = {
    type: 'button';
}

export type CheckboxType = {
    type: 'checkbox';
}

export type DateType = {
    type: 'date';
}

export type FileType = {
    type: 'file';
}

export type NumberType = {
    type: 'number';
}

export type RadioType = {
    type: 'radio';
}

export type SearchType = {
    type: 'search';

    endpoint: string;
    primaryKey: string;
    valueKey: string;
    search: TableSearch
    columns: Columns
}

export type SelectType = {
    type: 'select';
    endpoint?: string;
    items: (store: Store<fromStore.AppState>) => Observable<Array<Item>>;
}

export type TextType = {
    type: 'text';
}

export type TextareaType = {
    type: 'text-area';
}

export type MaskType = {
    type: 'mask';
    mask: string
}

export type HiddenType = {
    type: 'hidden';
    size?: number;
}