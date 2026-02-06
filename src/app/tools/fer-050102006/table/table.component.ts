import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'ge-table050102006',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class Table050102006Component {

  @Input() icon: boolean = true;
  edit: boolean = false;
  index: number = 0;
  @Input() item: any[] = [];
  @Output() addressChange = new EventEmitter<any[]>();
  @Output() onEvent = new EventEmitter<any>();


  remove(index: number) {
    this.item.splice(index, 1);
    this.addressChange.emit(this.item);
    this.onEvent.emit();
  }

}
