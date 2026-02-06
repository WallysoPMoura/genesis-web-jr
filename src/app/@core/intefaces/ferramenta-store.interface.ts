import { GenericObject } from "./generic.interface";

export interface SaveableFerramentaTableData {
    key: string;
    endpoint: string;
    collection: string;
}

export type CreateableFerramentaTableData = {
    ferramenta: number;
    collection: string;
    data: GenericObject;
}

export type UpdatableFerramentaTableData = {
    key: string;
    value: number;
    ferramenta: number;
    collection: string;
    data: GenericObject;
}

export type DeletableFerramentaTableData = Omit<UpdatableFerramentaTableData, 'data'>

