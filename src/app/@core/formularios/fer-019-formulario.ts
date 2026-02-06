import { Card } from "src/app/@core/intefaces/fomulario"
import { MASK } from "../enums/mask-enum"

export const FORMULARIO: Array<Card> = [
    {
        title: 'Dados Pessoais',
        rows: [
            [
                { control: 'cpdNome', label: 'Nome', type: 'text', size: 8 },
                { control: 'cpdTelefone', label: 'Telefone', type: 'mask', size: 2, mask: MASK.TELEFONE },
            ],
            [
                { control: 'cpdProfissao', label: 'Profissão', type: 'text', size: 4 },
                { control: 'cpdEmpresa', label: 'Empresa', type: 'text', size: 6 },
            ],
            [
                { control: 'cpdDtNasc', label: 'Dt. Nascimento', type: 'date', size: 2 },
                { control: 'cpdCpf', label: 'CPF', type: 'mask', size: 2, mask: MASK.CPF },
                { control: 'cpdRgEmissor', label: 'RG / Emissor', type: 'text', size: 2 },
                { control: 'cpdHabilitacao', label: 'Habilitação', type: 'text', size: 2 },
                { control: 'cpdCtps', label: 'Cart. Trabalho', type: 'text', size: 2 },
            ]
        ]
    },
    {
        title: 'Dados do Conjuge',
        rows: [
            [
                { control: 'cpdCjNome', label: 'Nome', type: 'text', size: 8 },
                { control: 'cpdCjFone', label: 'Telefone', type: 'mask', size: 2, mask: MASK.TELEFONE },
            ],
            [
                { control: 'cpdCjProfissao', label: 'Profissão', type: 'text', size: 4 },
                { control: 'cpdCjEmpresa', label: 'Empresa', type: 'text', size: 6 },
            ],
            [
                { control: 'cpdCjDtNasc', label: 'Dt. Nascimento', type: 'date', size: 2 },
                { control: 'cpdCjCpf', label: 'CPF', type: 'mask', size: 2, mask: MASK.CPF },
                { control: 'cpdCjRgEmissor', label: 'RG / Emissor', type: 'text', size: 2 },
                { control: 'cpdCjHabilitacao', label: 'Habilitação', type: 'text', size: 2 },
                { control: 'cpdCjCtps', label: 'Cart. Trabalho', type: 'text', size: 2 },
            ]
        ]
    }
]