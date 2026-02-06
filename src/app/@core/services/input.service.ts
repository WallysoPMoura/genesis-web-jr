import { Injectable } from '@angular/core';
import { Item } from '../intefaces/dropdown';

@Injectable({
  providedIn: 'root'
})
export class InputService {

  /**
   * Joga exeção se há valores duplicados.
   */
  public checkItems(items: Array<Item> | undefined) {
    if (items == undefined) {
      return console.warn('Items are empty')
    }

    if (!this.itemValuesAreUnique(items)) {
      console.error(items);
      throw Error("Items with duplicate values found")
    }
  }

  /**
   * Confere se o tamanho dos itens filtrados é do mesmo tamanho do original 
   */
  private itemValuesAreUnique(items: Array<Item>): boolean {
    return items.reduce((acc: number[], cur: Item) => [...acc, cur.value], []).filter((value, index, self) => self.indexOf(value) === index).length === items?.length
  }

}
