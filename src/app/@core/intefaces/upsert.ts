import { HTTPMethod } from "../types/methods.type";
import { GenericObject } from "./generic.interface";

export type Upsertable = {
    upsertEndpoint: string;
    data: GenericObject;
    method?: HTTPMethod
}