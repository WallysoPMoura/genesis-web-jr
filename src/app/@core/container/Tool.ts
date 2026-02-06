import { AbstractControl, FormGroup } from "@angular/forms";
import { ToolInterface, ListenerInterface, ActionInterface, Actions } from "../container/Types"
import { FormService } from "../services/form.service";
import { debounceTime, filter, pairwise, skip, startWith } from "rxjs";
import { Fields } from "../intefaces/fomulario";

export class Tool {

    /**
     * Rótulo da ferramenta.
     * Utilizado para identificar instancia.
     */
    public label!: string

    /**
     * Formulário utilizado pela ferramenta.
     * Construído por tool.component.ts
     */
    public form!: FormGroup

    /**
     * Todos os campos do formulário
     */
    public fields!: Fields

    /**
     * Lista de listeners registrados.
     */
    public listeners: ListenerInterface[] = []

    private constructor(tool: ToolInterface) {
        this.label = tool.label
        this.form = tool.form
        this.fields = tool.fields
    }

    /**
     * Cria uma nova instância da própria classe.
     */
    public static create(tool: ToolInterface) {
        return new Tool(tool)
    }

    /**
     * Verifica se existe alguma assinatura ativa em qualquer dos ouvintes.
     */
    private get hasActiveSubscriptions(): boolean {
        return this.listeners.some(listener => listener.subscription && !listener.subscription?.closed)
    }

    /**
     * Retorna os campos com o tipo de botão.
     */
    private get buttons(): Fields {
        return this.fields.filter(field => field.type === 'button')
    }

    /**
     * Retorna todos os campos com um listener
     */
    private get listenersArray(): Array<string> {
        return this.listeners.map(listener => listener.listener)
    }

    /**
     * Retorna todos os controles
     */
    private get controls(): Array<String> {
        return this.fields.map(field => field.control)
    }

    /**
     * Retorna o controle correspondente ao nome do campo especificado.
     */
    private field(control: string): AbstractControl {
        return this.form.get(control)!
    }


    /**
     * Verifica se os campos especificados existem no formulário.
     */
    private checkIfControlsExist(fields: string[]) {
        fields.forEach(field => {
            if (this.controls.includes(field)) return

            throw new Error(`O campo '${field}' não existe no formulário da ferramenta ${this.label}.`)
        })
    }

    /**
     * Verifica se há um loop entre os ouvintes e ações registradas.
     */
    private checkForLoops() {
        const checkedControls = new Set<string>();

        this.listeners.forEach(listener => {
            listener.actions.forEach(action => {
                const controlPair = `${listener.listener}-${action.control}`;

                // Control pair has already been checked, skip this iteration
                if (checkedControls.has(controlPair)) return

                this.listeners.forEach((l) => {
                    l.actions.forEach((a) => {
                        if (listener.listener === a.control && l.listener === action.control) {
                            throw new Error(`Loop identificado.`);
                        }
                    });
                });

                // Add control pair to checked controls set
                checkedControls.add(controlPair);
            });
        });
    }

    /**
     * Confere se os botões tiveram uma ação registrada.
     */
    private checkIfButtonsHaveActions() {
        this.buttons?.forEach(button => {
            if (this.listenersArray.includes(button.control)) return

            console.warn(`O botão ${button.control} não teve uma ação registrada.`)
        })
    }

    /**
     * Verifica se um listener com o nome especificado já foi registrado.
     */
    private listenerExists(search: string): boolean {
        return this.listeners.filter((l) => l.listener === search).length === 1
    }

    /**
     * Retorna o listener com o nome especificado
     */
    private findListener(control: string) {
        return this.listeners.find((listener) => listener.listener === control)!
    }

    /**
     * Registra as ações.
     */
    public registerActions(actions: Actions) {
        if (this.listeners.length) return

        actions.forEach(action => this.registerAction(action))

        this.checkIfButtonsHaveActions()
    }

    /**
     * Registra um novo listener
     */
    private registerAction(action: ActionInterface) {
        this.checkIfControlsExist([...action.fields, action.control])

        action.fields.forEach(field => {
            // Se existe uma ação registrada para o campo, adiciona a nova ação na lista de ações
            // Caso contrário, registra o campo e a ação como um novo listener
            this.listenerExists(field)
                ? this.findListener(field).actions.push(action)
                : this.listeners.push({ listener: field, actions: [action] })
        });
    }

    public subscribe() {
        if (this.hasActiveSubscriptions) return

        this.listeners.forEach((listener) => this.subscribeToListener(listener))
    }

    /**
     * Inscreve-se para receber notificações de mudança no listener especificado.
     */
    private subscribeToListener(listener: ListenerInterface) {
        // Obtém o controle associado ao listener
        const field = this.field(listener.listener)

        // Cria uma inscrição para a mudança de valor do controle
        const subscription = field.valueChanges
            .pipe(
                // tap(data => console.log(data)),
                debounceTime(250),
                // filter(value => !!value),
                //Adicionado pois estava executando as ações quando a ferramenta era aberta
                skip(1),
                startWith(field.value),
                pairwise(),
            ).subscribe(([prev, next]: [any, any]) => {
                // Ignora se o valor antigo é igual ao novo ou se não for um botão
                if (prev === next && !this.buttons.find(button => button.control === listener.listener)) return
                // if (!this.buttons.find(button => button.control === listener.listener)) return

                // Atualiza o campo do formulário com as ações especificadas no listener
                listener.actions.forEach(action => FormService.updateField({ ...action, form: this.form }))
            })

        // Armazena a inscrição no objeto do listener para futura referência
        listener.subscription = subscription
    }

    /**
     * Cancela todas as assinaturas de eventos e limpa a lista de listeners registrados.
     */
    public unsubscribe() {
        this.listeners.forEach((listener) => listener.subscription?.unsubscribe())
    }

}