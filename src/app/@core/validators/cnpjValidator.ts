import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function cnpjValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        console.log('cnpj')
        return null
    }
}