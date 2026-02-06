import { Component, OnInit } from '@angular/core';
import { NAV_ITEMS } from '../nav';

@Component({
  selector: 'ge-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.scss']
})
export class NotFoundComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  get items() {
    const tool = NAV_ITEMS.filter((item) => item.tool.includes('000')).shift();
    return tool?.items || [];
  }

}
