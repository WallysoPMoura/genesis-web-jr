import { Card } from "src/app/@core/intefaces/fomulario"

export const FORMULARIO: Array<Card> = [
    {
        title: 'Relatórios do Módulo Geral - Cadastro de Pessoas',
        // tables: [
        //     {
        //         observable: of([]),
        //         actions: ['view', 'edit'],
        //         columns: [
        //             { identifier: 'id', title: 'Código' },
        //             { identifier: 'name', title: 'Descrição' },
        //         ],
        //     }
        // ]
    },
    {
        title: '´Relatório Personalziado',
        rows: [
            [
                { control: 'b1', placeholder: 'Filtros', type: 'button', size: 3 },
                { control: 'b2', placeholder: 'Período', type: 'button', size: 3 },
                { control: 'b3', placeholder: 'Ordenar', type: 'button', size: 3 },
                { control: 'b4', placeholder: 'Separar', type: 'button', size: 3 },
            ],
        ]
    }
]