import { FormBuilder, FormGroup } from "@angular/forms";
import { Crumb } from 'src/app/@core/intefaces/breadcrumb-interface';
import { Tool } from "./Tool";
import { Card, Field, Infos } from "../intefaces/fomulario"
import { FormService } from "../services/form.service";
import { ToolService } from "../services/tool.service";
import { SimpleModalService } from "ngx-simple-modal";
import { Actions } from "./Types";
import { Subscription } from "rxjs";

import { Store } from '@ngrx/store';
import * as fromStore from '../../@core/store';
import { TableConfig } from "../intefaces/tabela";
import { GenericObject } from "../intefaces/generic.interface";
import * as _ from "lodash";
import { HTTPMethod } from "../types/methods.type";

export class Ferramenta {

    public tool!: Tool

    public form!: FormGroup

    public cards!: Card[]

    public name!: string;

    public breadcrumb!: Array<Crumb>

    public actions: Actions = []

    public service = new FormService(new FormBuilder())

    public toolService!: ToolService;

    public modalService!: SimpleModalService;

    public editarSub!: Subscription

    public endpoint!: string

    public field!: string

    public collection?: string

    public isArray?: boolean;

    public infos!: Infos;

    public store?: Store<fromStore.AppState>

    public tableConfig?: TableConfig

    public upsertEndpoint?: string

    public excludeEndpoint?: string

    public subscription!: Subscription

    public payload?: FormData

    public method?: HTTPMethod

    /**
     * Retorna todos os campos do cards
     */
    public get fields(): Array<Field> {
        return this.service.fields(this.cards)
    }

    public fieldExists(control: string): boolean {
        return this.fields.filter(f => f.control === control).length !== 0
    }

    public fieldDoesNotExist(control: string): boolean {
        return !this.fieldExists(control)
    }

    /**
     * Retorna um campo
     */
    public findField(control: string): Field {
        if (this.fieldDoesNotExist(control)) throw new Error(`O campo ${control} não existe`)

        return this.fields.find(field => field.control === control)!
    }

    /**
     * Retorna os validators originais (definido no JSON) de um campo.
    */
    public fieldValidators(control: string): Array<any> {
        if (this.fieldDoesNotExist(control)) throw new Error(`O campo ${control} não existe`)

        return this.findField(control).validators!
    }

    /**
     * Retorna a instância da ferramenta
     */
    get instance() {
        return this as Ferramenta;
    }

    async resetForm(): Promise<void> {
        const cards = this.cards.filter(item => item != this.infos).reduce((a, b) => [...a, b], [] as Card[])

        const infoControls = this.infos?.rows.flat().map(row => row.control) || []

        this.service.fields(cards)
            .filter(field => field.type != 'button')
            .map(field => field.control)
            .filter(control => !infoControls.includes(control))
            .forEach(control => this.form.get(control)?.reset())
    }

    /**
     * Atualiza o valor de um controle de formulário com os dados fornecidos.
     *
     * @param control - O nome do controle de formulário a ser atualizado.
     * @param data - Os dados a serem usados para atualizar o controle.
     * @param path - (Opcional) Um caminho para acessar os dados dentro de 'data'.
     *               Se não fornecido, o controle será atualizado diretamente com 'data'.
     */
    public patchControl(control: string, data: GenericObject, path?: string) {
        this.form.get(control)?.patchValue(_.get(data, path ?? control))
    }
} 