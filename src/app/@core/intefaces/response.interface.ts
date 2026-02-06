import { GenericObject } from "./generic.interface";

export type Response = {
    success: string;
    jSonRest: string;
    idNumber: number;
    objeto: GenericObject;
}

export type Error = {
    error: string;
    jSonRest: string;
}
