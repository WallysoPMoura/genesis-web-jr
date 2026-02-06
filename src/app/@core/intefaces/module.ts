import { Action } from "../enums/action-enum";

export interface Module {
    module: string;
    currentAction: Action;
}