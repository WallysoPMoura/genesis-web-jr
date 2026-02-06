import { FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Fields } from '../intefaces/fomulario';

export type Actions = Array<ActionInterface>

export interface ListenerInterface {
    actions: ActionInterface[]
    listener: string
    subscription?: Subscription | undefined
}

export interface ActionInterface {
    fields: string[];
    callback: (...values: any[]) => any;
    control: string;
    execute: (form: FormGroup, control: string, result: any) => void;
}

export interface ToolInterface {
    label: string;
    form: FormGroup
    fields: Fields
}