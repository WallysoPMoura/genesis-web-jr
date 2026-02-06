import { Filter } from "../filter.interface";

export type Pagination<T> = {
    content: Array<T>;
    pageable: Pageable;
    last: boolean;
    totalPages: number;
    totalElements: number;
    number: number;
    sort: Sort;
    size: number;
    first: boolean;
    numberOfElements: number;
    empty: boolean;
}

export type Pageable = {
    sort: Sort;
    offset: number;
    pageSize: number;
    pageNumber: number;
    paged: boolean;
    unpaged: boolean;
}

export type Sort = {
    sorted: boolean;
    unsorted: boolean;
    empty: boolean;
}

export type PaginationRequest = {
    size: number;
    page: number;
}

export type SearchPaginationRequest = PaginationRequest & {
    endpoint: string;
    filter?: Filter
}