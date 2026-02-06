import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { Component, OnInit } from '@angular/core';
import { Subject } from 'rxjs';


@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
  animations: [
    trigger('listAnimation', [
      transition('* <=> *', [
        query(':enter',
          [style({ opacity: 0 }), stagger('30ms', animate('600ms ease-out', style({ opacity: 1 })))],
          { optional: true }
        ), query(':leave', animate('200ms', style({ opacity: 0 })), { optional: true })
      ])
    ])
  ]
})
export class SearchComponent implements OnInit {

  searchSubject = new Subject<any>();
  options!: Array<string | undefined>;

  constructor() { }

  ngOnInit(): void {
    this.handleSubject();

  }

  handleSubject() {
    // this.searchSubject.pipe(debounceTime(1000)).subscribe((field) => {
    //   const value = field.value;
    //   if (value) {
    //     const tools = ENVIRONMENT_ITEMS.map((ambiente) => ambiente.children?.map(modules => modules.modules?.map(tools => tools.tools))).flat(3);
    //     this.options = tools.filter((tool) => tool?.title.toLowerCase().includes(value.toLowerCase())).map((tool) => tool?.title);
    //   } else {
    //     this.options = [];
    //   }
    // });
  }

}
