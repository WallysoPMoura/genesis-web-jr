import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-billboard',
  templateUrl: './billboard.component.html',
  styleUrls: ['./billboard.component.scss']
})
export class BillboardComponent implements OnInit {

  constructor() {
    
  }

  ngOnInit(): void { }

  singleClick(){
    console.warn('Single Click')
  }

  dbClick() {
    console.warn('Double Click')
  }

}
