import { Validators } from "@angular/forms"
import { Card } from "src/app/@core/intefaces/fomulario"

export const FORMULARIO: Array<Card> = [
    {
        title: 'Classificação de Pessoas',
        rows: [
            [
                {
                    control: 'ccId', label: 'Cod Classificação', placeholder: 'Código', type: 'search', validators: [Validators.required], size: 2,
                    fullpath: 'cadclasPessoasResumido.ccId',
                    endpoint: 'cadclasPessoasGetPageResumido',
                    primaryKey: 'cadclasPessoasResumido.ccId',
                    valueKey: 'cadclasPessoasResumido.ccId',
                    search: { active: true },
                    columns: [
                        { identifier: 'ccId', title: 'Identificador' },
                        { identifier: 'ccNome', title: 'Nome' },
                    ]
                },

                { control: 'ccNome', label: 'Classificação', placeholder: 'Classificação', disabled: true, type: 'text', fullpath: 'cadclasPessoasResumido.ccNome', size: 5 },
            ],
            [
                { control: 'ctpId', label: 'Cod Categoria', placeholder: 'Código', disabled: true, type: 'text', fullpath: 'cadclasPessoasResumido.ccIdCatCadcategoriaPessoasResumido.ctpId', size: 2 },
                { control: 'ctpNome', label: 'Categoria', placeholder: 'Categoria', disabled: true, type: 'text', fullpath: 'cadclasPessoasResumido.ccIdCatCadcategoriaPessoasResumido.ctpNome', size: 5 },
            ],
            [
                { control: 'scpId', label: 'Cod Sub-categoria', placeholder: 'Código', disabled: true, type: 'text', fullpath: 'cadclasPessoasResumido.ccIdSubCatCadsubCategoriaPessoasResumido.scpId', size: 2 },
                { control: 'scpNome', label: 'Sub-Categoria', placeholder: 'Categoria', disabled: true, type: 'text', fullpath: 'cadclasPessoasResumido.ccIdSubCatCadsubCategoriaPessoasResumido.scpNome', size: 5 },
            ],
            [
                { control: 'gpId', label: 'Cod Grupo', placeholder: 'Código', disabled: true, type: 'text', fullpath: 'cadclasPessoasResumido.ccIdGrupoCadgruPessoasResumido.gpId', size: 2 },
                { control: 'gpNome', label: 'Grupo', placeholder: 'Grupo', type: 'text', disabled: true, fullpath: 'cadclasPessoasResumido.ccIdGrupoCadgruPessoasResumido.gpNome', size: 5 },
            ],
            [
                { control: 'sgpId', label: 'Cod Sub-grupo', placeholder: 'Código', disabled: true, type: 'text', fullpath: 'cadclasPessoasResumido.ccIdSubGrupoCadsubGrupoPessoasResumido.sgpId', size: 2 },
                { control: 'sgpNome', label: 'Sub-grupo', placeholder: 'Sub-grupo', disabled: true, type: 'text', fullpath: 'cadclasPessoasResumido.ccIdSubGrupoCadsubGrupoPessoasResumido.sgpNome', size: 5 },
            ],
            [
                { control: 'rapId', label: 'Cod Ramo Atividade', placeholder: 'Código', disabled: true, type: 'text', fullpath: 'cadclasPessoasResumido.ccIdRamoAtvCadramoAtivPessoasResumido.rapId', size: 2 },
                { control: 'rapNome', label: 'Ramo de Atividade', placeholder: 'Ramo de Atividade', disabled: true, type: 'text', fullpath: 'cadclasPessoasResumido.ccIdRamoAtvCadramoAtivPessoasResumido.rapNome', size: 5 },
            ],
        ]
    },
    {
        title: 'Rede de Clientes',
        rows: [
            [
                {
                    control: 'rpId', label: 'Código', placeholder: 'Código', type: 'search', size: 2,
                    fullpath: 'cadpessoasRede.rpIdRedeCadredePessoasResumido.rpId',
                    endpoint: 'cadredePessoasGetPageResumido',
                    primaryKey: 'cadpessoasRede.rpIdRedeCadredePessoasResumido.rpId',
                    valueKey: 'cadpessoasRede.rpIdRedeCadredePessoasResumido.rpId',
                    search: { active: true },
                    columns: [
                        { identifier: 'rpId', title: 'Identificador' },
                        { identifier: 'rpNome', title: 'Nome' },
                    ]
                },
                { control: 'rpIdPessoa', type: 'hidden', size: 2, fullpath: 'cadpessoasRede.rpIdPessoa' },
                { control: 'rpNome', label: 'Rede de Clientes', placeholder: 'Rede de Clientes', disabled: true, type: 'text', size: 5, fullpath: 'cadpessoasRede.rpIdRedeCadredePessoasResumido.rpNome' },
            ]
        ]
    }
]