import { Validators } from "@angular/forms"
import { Card } from "src/app/@core/intefaces/fomulario"
import * as ITEMS from "../items/items"
import { of } from "rxjs"

export const FORMULARIO: Array<Card> = [
    {
        title: 'Dados para Faturamento',
        rows: [
            [
                {
                    control: 'cpTraId', label: 'Transportadora', type: 'search', validators: [Validators.required], size: 2,
                    endpoint: 'cadpessoasGetPage',
                    fullpath: 'cpfIdTraCadpessoasResumido.cpId',
                    primaryKey: 'cpfIdTraCadpessoasResumido.cpId',
                    valueKey: 'cpfIdTraCadpessoasResumido.cpId',
                    search: { active: true },
                    columns: [
                        { identifier: 'cpId', title: 'Identificador' },
                        { identifier: 'cpRazaoSoc', title: 'Nome' },
                    ]
                },
                { control: 'cpTraRazaoSoc', label: 'Nome da Transportadora', type: 'text', disabled: true, validators: [Validators.required], size: 7, fullpath: 'cpfIdTraCadpessoasResumido.cpRazaoSoc' },
                { control: 'cpfTipoFrete', label: 'Tipo de Frete', type: 'select', validators: [Validators.required], size: 3, items: () => of(ITEMS.FRETES), default: ITEMS.FRETES.at(4) },
            ],
        ]
    },
    {
        title: 'Fiscal',
        rows: [
            [

                { control: 'codigo_regime_tributario', label: 'Código de Regime Tributário', type: 'select', validators: [Validators.required], size: 3, items: () => of(ITEMS.REGIME), default: ITEMS.REGIME.at(0), fullpath: 'cpfIdCrtCadcrtResumido.crtId' },
                { control: 'crtNome', label: 'Código de Regime Tributário', type: 'hidden', validators: [Validators.required], size: 3, fullpath: 'cpfIdCrtCadcrtResumido.crtNome' },

                { control: 'cpfConsFinal', label: 'Consumidor Final', type: 'select', validators: [Validators.required], size: 3, items: () => of(ITEMS.YES_NO) },
                { control: 'cpfIsento', label: 'Isento', type: 'select', validators: [Validators.required], size: 3, items: () => of(ITEMS.YES_NO), default: ITEMS.YES_NO.at(1) },
                { control: 'cpfAliquotaEspecial', label: 'Aliquota Especial', type: 'select', validators: [Validators.required], size: 3, items: () => of(ITEMS.YES_NO), default: ITEMS.YES_NO.at(1) },
            ],
        ]
    },
    {
        title: 'Comercial',
        rows: [
            [
                { control: 'cpfDescEsp', label: 'Desc. Especial %', type: 'number', size: 3 },
                { control: 'cpfLimCred', label: 'Limite de Crédito', type: 'number', size: 3 },
                { control: 'cpfBloqVendasAPrazo', label: 'Bloquear Vendas a Prazo', type: 'select', validators: [Validators.required], size: 3, items: () => of(ITEMS.YES_NO), default: ITEMS.YES_NO.at(1) },
                { control: 'cpfBloqConvenios', label: 'Bloquear Convênios', type: 'select', validators: [Validators.required], size: 3, items: () => of(ITEMS.YES_NO), default: ITEMS.YES_NO.at(1) },
            ],
            [
                // { control: 'cod_convenio', label: 'Cod. Convênio', type: 'search', size: 3, },
                {
                    control: 'cod_convenio', label: 'Cod. Convênio', type: 'search', validators: [Validators.required], size: 2,
                    endpoint: 'cadpessoasGetPageResumido',
                    fullpath: 'cpfIdConvCadpessoasResumido.cpId',
                    primaryKey: 'cpfIdConvCadpessoasResumido.cpId',
                    valueKey: 'cpfIdConvCadpessoasResumido.cpId',
                    search: { active: true },
                    columns: [
                        { identifier: 'cpId', title: 'Identificador' },
                        { identifier: 'cpRazaoSoc', title: 'Nome' },
                    ]
                },
                { control: 'convenio', label: 'Convênio', type: 'text', disabled: true, validators: [Validators.required], size: 7, fullpath: 'cpfIdConvCadpessoasResumido.cpRazaoSoc' },
            ],
            [
                {
                    control: 'cpvId', label: 'Cod. Política de Vendas', type: 'search', validators: [Validators.required], size: 2,
                    endpoint: 'cadpoliticaVendasGetPageResumido',
                    fullpath: 'cpfIdPoliticaVendasCadpoliticaVendasResumido.cpvId',
                    primaryKey: 'cpfIdPoliticaVendasCadpoliticaVendasResumido.cpvId',
                    valueKey: 'cpfIdPoliticaVendasCadpoliticaVendasResumido.cpvId',
                    search: { active: true },
                    columns: [
                        { identifier: 'cpvId', title: 'Identificador' },
                        { identifier: 'cpvNome', title: 'Nome' },
                    ]
                },
                { control: 'cpvNome', label: 'Política de Vendas', type: 'text', disabled: true, validators: [Validators.required], size: 7, fullpath: 'cpfIdPoliticaVendasCadpoliticaVendasResumido.cpvNome' },
            ],
        ]
    },
    {
        title: 'Financeiro',
        rows: [
            [
                {
                    control: 'dcId', label: 'Cod. Depto', type: 'search', validators: [Validators.required], size: 2,
                    endpoint: 'caddptoContasPageResumido',
                    fullpath: 'cpfIdDepCredCaddptoContasResumido.dcId',
                    primaryKey: 'cpfIdDepCredCaddptoContasResumido.dcId',
                    valueKey: 'cpfIdDepCredCaddptoContasResumido.dcId',
                    search: { active: true },
                    columns: [
                        { identifier: 'cscId', title: 'Identificador' },
                        { identifier: 'cscNome', title: 'Nome' },
                    ]
                },
                { control: 'departamento', label: 'Departamento', type: 'text', disabled: true, validators: [Validators.required], size: 7, fullpath: 'cpfIdDepCredCaddptoContasResumido.dcNome' },
            ],
            [
                {
                    control: 'cscId', label: 'Cod. Setor', type: 'search', validators: [Validators.required], size: 2,
                    endpoint: 'cadsetorContasGetPageResumido',
                    fullpath: 'cpfIdSetorCadsetorContasResumido.cscId',
                    primaryKey: 'cpfIdSetorCadsetorContasResumido.cscId',
                    valueKey: 'cpfIdSetorCadsetorContasResumido.cscId',
                    search: { active: true },
                    columns: [
                        { identifier: 'cscId', title: 'Identificador' },
                        { identifier: 'cscNome', title: 'Nome' },
                    ]
                },
                { control: 'setor', label: 'Setor', type: 'text', disabled: true, validators: [Validators.required], size: 7, fullpath: 'cpfIdSetorCadsetorContasResumido.cscNome' },
            ],
        ]
    },
    {
        title: 'Contábil/Fiscal',
        rows: [
            [
                // { control: 'cod_plano_contas', label: 'Cod.Plano Contas', type: 'search', validators: [Validators.required], size: 3 },
                {
                    control: 'cpcId', label: 'Cod. Plano Contas', type: 'search', validators: [Validators.required], size: 2,
                    endpoint: 'cadplanoContasGetPageResumido',
                    fullpath: 'cpfIdPlanoContasCredCadplanoContasResumido.cpcId',
                    primaryKey: 'cpfIdPlanoContasCredCadplanoContasResumido.cpcId',
                    valueKey: 'cpfIdPlanoContasCredCadplanoContasResumido.cpcId',
                    search: { active: true },
                    columns: [
                        { identifier: 'cpcId', title: 'Identificador' },
                        { identifier: 'cpcNome', title: 'Nome' },
                    ]
                },
                { control: 'cpcNome', label: 'Plano de Contas', disabled: true, type: 'text', validators: [Validators.required], size: 7, fullpath: 'cpfIdPlanoContasCredCadplanoContasResumido.cpcNome' },
                { control: 'ccNatpc', label: 'Natureza', type: 'text', size: 1 }
            ],
            [
                {
                    control: 'ccCodigo', label: 'Cod. Centro de Custo', type: 'search', validators: [Validators.required], size: 2,
                    endpoint: 'cadccuContasGetPageResumido',
                    fullpath: 'cpfIdCcuCredCadccuContasResumido.ccCodigo',
                    primaryKey: 'cpfIdCcuCredCadccuContasResumido.ccCodigo',
                    valueKey: 'cpfIdCcuCredCadccuContasResumido.ccCodigo',
                    search: { active: true },
                    columns: [
                        { identifier: 'ccCodigo', title: 'Código' },
                        { identifier: 'ccNome', title: 'Nome' },
                    ]
                },
                { control: 'ccNome', label: 'Centro de Custos', disabled: true, type: 'text', validators: [Validators.required], size: 7, fullpath: 'cpfIdCcuCredCadccuContasResumido.ccNome' },
                { control: 'ccNatdc', label: 'Natureza', type: 'text', size: 1, fullpath: 'cpfIdCcuCredCadccuContasResumido.ccNatdc' }
            ],
        ]
    },
    {
        title: 'Cobrança',
        rows: [
            [
                {
                    control: 'bId', label: 'Cod. Banco', type: 'search', validators: [Validators.required], size: 2,
                    endpoint: 'cadbcoGetPageResumido',
                    fullpath: 'cpfIdContaCadcaixaContasResumido.ccId',
                    primaryKey: 'cpfIdContaCadcaixaContasResumido.ccId',
                    valueKey: 'cpfIdContaCadcaixaContasResumido.ccId',
                    search: { active: true },
                    columns: [
                        { identifier: 'bId', title: 'Identificador' },
                        { identifier: 'bNome', title: 'Nome' },
                    ]
                },
                { control: 'bNome', label: 'Banco', type: 'text', disabled: true, validators: [Validators.required], size: 7, fullpath: 'cpfIdContaCadcaixaContasResumido.ccNome' },
            ]
        ]
    }
]

