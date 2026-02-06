import { Card } from "src/app/@core/intefaces/fomulario"

export const FORMULARIO: Array<Card> = [
    {
        title: 'Relatórios do Módulo Geral - Cadastro de Pessoas',
        rows: [
            [
                { control: 'cp_020103001', placeholder: 'Fer-020103001 - Cadstro de Observações Gerais - Cadastro de pessoas', disabled: true, type: 'text', size: 10 },
                { control: 'cp_020103001_button', placeholder: 'Abrir', type: 'button', size: 2 }
            ],
            [
                { control: 'cp_020103002', placeholder: 'Fer-020103002 - Cadastro de Observações - Ordem de Serviço', disabled: true, type: 'text', size: 10 },
                { control: 'cp_020103002_button', placeholder: 'Abrir', type: 'button', size: 2 }
            ],
            [
                { control: 'cp_020103003', placeholder: 'Fer-020103003 - Cadastro de Observasções - Ordem de Produção', disabled: true, type: 'text', size: 10 },
                { control: 'cp_020103003_button', placeholder: 'Abrir', type: 'button', size: 2 }
            ],
            [
                { control: 'cp_020103004', placeholder: 'Fer-020103004 - Cadastro de Observasções - Pedido de Vendas', disabled: true, type: 'text', size: 10 },
                { control: 'cp_020103004_button', placeholder: 'Abrir', type: 'button', size: 2 }
            ],
            [
                { control: 'cp_020103005', placeholder: 'Fer-020103005 - Cadastro de Observasções - Pedido de Compras', disabled: true, type: 'text', size: 10 },
                { control: 'cp_020103005_button', placeholder: 'Abrir', type: 'button', size: 2 }
            ],
            [
                { control: 'cp_020103006', placeholder: 'Fer-020103006 - Cadastro de Observasções - Nota Fiscal', disabled: true, type: 'text', size: 10 },
                { control: 'cp_020103006_button', placeholder: 'Abrir', type: 'button', size: 2 }
            ],
            [
                { control: 'cp_037', placeholder: 'Fer-037 - Relatórios do Módulo - Observações - Cadastro de Pessoas', disabled: true, type: 'text', size: 10 },
                { control: 'cp_037_button', placeholder: 'Abrir', type: 'button', size: 2 }
            ],
            [
                { control: 'cp_038', placeholder: 'Fer-038 - Parâmetros do Módulo - Observçaões - Cadastro de Pessoas', disabled: true, type: 'text', size: 10 },
                { control: 'cp_038_button', placeholder: 'Abrir', type: 'button', size: 2 }
            ],
        ]
    }
]
