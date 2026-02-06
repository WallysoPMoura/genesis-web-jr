import { Validators } from "@angular/forms"
import { Card } from "src/app/@core/intefaces/fomulario"

export const FORMULARIO: Array<Card> = [
    {
        title: 'Observações Gerais',
        rows: [
            [
                { control: 'cp_observacao', label: 'Observação', type: 'text-area', validators: [Validators.required], size: 12 }
            ]
        ]
    }
]