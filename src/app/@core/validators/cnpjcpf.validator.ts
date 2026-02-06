import { Directive } from "@angular/core";
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from "@angular/forms";

@Directive({
  selector:'[cnpj-cpf]',
  providers: [{
    provide: NG_VALIDATORS,
    useExisting: CnpjCpfValidator,
    multi: true
  }]
})
export class CnpjCpfValidator implements Validator{

  validate(control: AbstractControl): ValidationErrors | null {
    const controlValue = control.value as string | null;

    if(!controlValue){
      return null;
    }
    if(this.checkCpfOrCnpj(controlValue)){
      return null;
    }
    return {
      cnpjcpf:{
        expected:true,
        currentValue: controlValue
      }
    }
  }

  registerOnValidatorChange?(fn: () => void): void {
   // throw new Error("Method not implemented.");
  }



  isCnpj: boolean = false;
  isValid: boolean = true;
  checkCpfOrCnpj(control:string) {
      const value = control.replace(/\D/g, '');
      this.isCnpj = value.length === 14;

      if (this.isCnpj) {
        return this.isValidCNPJ(value);
      } else {
        return this.isValidCPF(value);
      }

  }

  isValidCPF(cpf: any) {
    if (!cpf) return true
    if (typeof cpf !== 'string') return false
    cpf = cpf.replace(/[^\d]+/g, '')
    if (cpf.length !== 11 || !!cpf.match(/(\d)\1{10}/)) return false
    cpf = cpf.split('').map((el: any) => +el)
    const rest = (count: any) => (cpf.slice(0, count - 12)
      .reduce((soma: any, el: any, index: any) => (soma + el * (count - index)), 0) * 10) % 11 % 10
    return rest(10) === cpf[9] && rest(11) === cpf[10]
  }

  isValidCNPJ(cnpj: string): boolean {
    if (!cnpj) return true
    if (cnpj.length !== 14 || /^(\d)\1{13}$/.test(cnpj)) return false;

    const calc = (slice: number) => {
      const weights = slice === 12
        ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
        : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

      let sum = 0;
      for (let i = 0; i < slice; i++) {
        sum += parseInt(cnpj[i]) * weights[i];
      }
      const remainder = sum % 11;
      return remainder < 2 ? 0 : 11 - remainder;
    };

    return calc(12) === parseInt(cnpj[12]) && calc(13) === parseInt(cnpj[13]);
  }



}
