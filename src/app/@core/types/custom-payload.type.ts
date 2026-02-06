import { HTTPMethod } from "./methods.type";

export interface ContainsCustomPayload {
    payload: FormData
    method?: HTTPMethod
}

export type CustomPayload = {
    cpdIdCadpessoas: number;
    dataExcluidos: DeleteData[];
    data: CustomData
    files: File[]
}

export type DeleteData = {
    cpId: number;
    cadpessoasDoc: {
        cpdId: number
    }[]
}

export type CustomData = {
    cpId: number;
    cadpessoasDoc: Document[]
}

type Document = {
    cpdNome: string;
    cpdFormato: string;
    cpdObs?: string;
}