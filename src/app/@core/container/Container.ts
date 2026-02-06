import { Tool } from "./Tool";
import { ToolInterface } from "./Types";
import { Module } from "../intefaces/module";

export class Container {

    private static __instance: Container;

    private tools: Array<Tool> = []

    public modules: Array<Module> = []

    private constructor() { }

    public static get instance(): Container {
        if (!Container.__instance) {
            Container.__instance = new Container()
        }

        return Container.__instance
    }

    private exists(search: string): boolean {
        return this.tools.filter((tool: Tool) => tool.label === search).length === 1
    }

    private find(search: string): Tool {
        return this.tools.find(tool => tool.label === search)!
    }

    public register(tool: ToolInterface) {
        if (!this.exists(tool.label)) {
            this.tools.push(Tool.create(tool))
        }

        return this.find(tool.label)
    }

    public get(tool: string): Tool | undefined {
        return this.find(tool)
    }

    public registerModule(module: Module): Module {
        if (this.modules.filter(m => m.module === module.module).length === 1) {
            return this.modules.filter(m => m.module === module.module).at(0)!
        }

        this.modules.push(module)

        return module
    }

    public getModule(module: string): Module {
        return this.modules.filter(m => m.module === module).at(0)!
    }
}