import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'button[ge-button]',
  template: '<ng-content></ng-content>',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent implements OnInit {


  constructor() { }

  ngOnInit(): void {
  }

}
