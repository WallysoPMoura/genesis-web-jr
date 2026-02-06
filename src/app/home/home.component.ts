import { Component, OnInit } from '@angular/core';
import { NAV_ITEMS } from '../nav';

@Component({
  selector: 'ge-home',
  template: `<genesis-layout [items]="items">
                <router-outlet></router-outlet>
              </genesis-layout>`,
})
export class HomeComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  get items() {
    const tool = NAV_ITEMS.filter((item) => item.tool.includes('000')).shift();
    return tool?.items || [];
  }


}
