import { Infos } from "../intefaces/fomulario";
import * as fromStore from '../../@core/store';
import * as ITEMS from "../items/items"
import { of } from "rxjs";

export const pessoasInfos: Infos = {
    rows: [
        [
            { control: 'cpId', label: 'Código', type: 'text', disabled: true, validators: [], size: 2 },
            { control: 'cpRazaoSoc', label: 'Razão Social / Nome', type: 'text', disabled: true, validators: [], size: 6 },
            { control: 'cpStatus', label: 'Status', type: 'select', disabled: true, validators: [], size: 2, items: () => of(ITEMS.STATUS) },
            { control: 'cpSituacao', label: 'Situação', type: 'select', disabled: true, validators: [], size: 2, items: () => of(ITEMS.SITUACAO) },
            { control: 'cpTipoPessoa', label: 'Tipo Pessoa', type: 'hidden', disabled: true, size: 2 }
        ]
    ],
    selector: fromStore.selectSelectedPessoa
};