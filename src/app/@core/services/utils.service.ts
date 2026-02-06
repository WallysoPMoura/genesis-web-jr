import { Injectable } from '@angular/core';
import { EXTENSIONS, ICONS, TYPES } from '../types/file-mimetypes';
import * as _ from 'lodash';

@Injectable({
  providedIn: 'root'
})
export class UtilsService {

  constructor() { }

  flattenObject(obj: any, prefix = '', showPath = true): Object {
    let flattened = {};

    for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
        const propKey = showPath ? `${prefix.length == 0 ? '' : prefix + '.'}${key}` : key;

        if (typeof obj[key] === 'object' && obj[key] !== null) {
          const nestedObj = this.flattenObject(obj[key], propKey, showPath);
          flattened = { ...flattened, ...nestedObj };
        } else {
          Object.assign(flattened, { [propKey]: obj[key] });
        }
      }
    }

    return flattened;
  }

  toArray<T>(response: any): Array<T> {
    return response instanceof Array ? response : [response]
  }

  isArray(obj: any): obj is Array<any> {
    return obj && typeof obj === "object" && obj.constructor === Array;
  }

  /**
   * Retorna string com o objeto convertido a um query
   */
  toParams(object: { [key: string]: any }): string {
    return new URLSearchParams(object).toString()
  }

  /**
   * Verifica se o objeto está vazio
   * @param obj
   * @returns
   */
  isObjectEmpty(obj: object): boolean {
    return Object.keys(obj).length === 0;
  }

  /**
   * Valida se a string é uma data
   */
  public isDateValid(value: any) {
    return (
      typeof value === 'string' &&
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}\+\d{4}$/.test(value) &&
      !isNaN(new Date(value).getTime())
    );
  }

  /*
  * Pega o tipo do arquivo pela url
  */
  getExtensionFromUrl(url: string) {
    // Separar a URL em um array de strings
    const urlParts = url.split('/');

    // Pegar o último item do array
    const fileName = urlParts[urlParts.length - 1];

    // Pegar o ponto que separa o nome do arquivo da extensão
    const extensionIndex = fileName.lastIndexOf('.');

    // Se o ponto não for encontrado, a extensão é vazia
    if (extensionIndex === -1) {
      return '';
    }
    // Pegar a extensão do arquivo
    return fileName.substring(extensionIndex + 1);
  }

  validarCPF(cpf: string): boolean {
    cpf = cpf.replace(/[^\d]/g, ''); // Remover caracteres não numéricos

    if (cpf.length !== 11 || cpf.split('').every(d => d === cpf[0])) {
      return false; // CPF deve ter 11 dígitos e não pode ser composto por um único dígito.
    }

    const digit1 = parseInt(cpf.charAt(9));
    const digit2 = parseInt(cpf.charAt(10));

    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += parseInt(cpf.charAt(i)) * (10 - i);
    }

    let remainder = (sum * 10) % 11;
    remainder = remainder === 10 ? 0 : remainder; // Corrigir caso o resto seja 10

    if (remainder !== digit1) {
      return false; // Se o primeiro dígito verificador não bater, retorna falso
    }

    sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += parseInt(cpf.charAt(i)) * (11 - i);
    }

    remainder = (sum * 10) % 11;
    remainder = remainder === 10 ? 0 : remainder; // Corrigir caso o resto seja 10

    return remainder === digit2; // Verifica o segundo dígito verificador
  }

  validarCNPJ(cnpj: string): boolean {
    if(!cnpj) return true
    cnpj = cnpj.replace(/[^\d]/g, ''); // Remover caracteres não numéricos

    if (cnpj.length !== 14 || cnpj.split('').every(d => d === cnpj[0])) {
      return false; // CNPJ deve ter 14 dígitos e não pode ser composto por um único dígito.
    }

    const weights = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const digits = cnpj.split('').map(digit => parseInt(digit));
    const sum = digits.slice(0, 12).reduce((acc, digit, index) => acc + digit * weights[index], 0);
    const remainder = (sum % 11) < 2 ? 0 : 11 - (sum % 11);

    if (remainder !== digits[12]) {
      return false;
    }

    const newWeights = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const newSum = digits.slice(0, 13).reduce((acc, digit, index) => acc + digit * newWeights[index], 0);
    const newRemainder = (newSum % 11) < 2 ? 0 : 11 - (newSum % 11);

    return newRemainder === digits[13];
  }

  getFileType(extension: string) {
    var fileType = TYPES.filter(
      type => {
        return type.ext.includes(extension.toLowerCase());
      }
    );
    return fileType[0] || { type: "undefined" }
  }

  getFileIcon(extension: string) {
    var extIcon: any;
    var defIcon: any;

    // Busca o icone pela extensão
    extIcon = [...ICONS].filter(icon => {
      return icon.ext.includes(extension.toLowerCase());
    }
    );
    // retorno padrão
    defIcon = [...ICONS].filter(icon => {
      return icon.ext.includes('default');
    }
    );
    return extIcon.length > 0 ? extIcon[0].icon : defIcon[0].icon;
  }

  getFileTypeByExtension(extension: string) {

    if(!extension) return 'Unknown';

    const lowercaseExtension = extension.toLowerCase();

    // Use findKey to find the key whose extension array includes the given extension
    const fileTypeFound = _.findKey(EXTENSIONS, (extensions) => extensions.includes(lowercaseExtension));

    return fileTypeFound || "Unknown"
  }

   formatDatetimeLocal(value: string | null): string | null {
    if (!value) return null;
    const date = new Date(value);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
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

  formatDatetime = (data: string | null): string | null => {
  if (!data) return null;

  const d = new Date(data);
  const pad = (n: number) => n.toString().padStart(2, '0');

  const day = pad(d.getDate());
  const month = pad(d.getMonth() + 1);
  const year = d.getFullYear();

  return `${day}-${month}-${year}`;
};

 formatDate(dateString: string): string {
    const d = new Date(dateString);
    return d.toISOString().split('T')[0];
  }


}
