import { GenericObject } from "./generic.interface"

export type GenericEvent = {
    origin: string
} & (TableActionEvent | SearchInputEvent)

export type TableActionEvent = {
    origin: 'table',
    type: 'view' | 'edit' | 'delete' | 'doc',
    data: GenericObject
}

export type SearchInputEvent = {
    origin: 'search';
    input: string;
    data: GenericObject
}
