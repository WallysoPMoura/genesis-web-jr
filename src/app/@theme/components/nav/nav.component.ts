import { Component, EventEmitter, HostListener, Input, OnInit, Output, QueryList, ViewChildren } from '@angular/core';
import { NavItemComponent } from './nav-item/nav-item.component';
import { NavigationEnd, Router } from '@angular/router';
import { NAV_ITEMS } from 'src/app/nav';

@Component({
  selector: 'ge-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss']
})
export class NavComponent implements OnInit {

  @Input() items: Array<any> = [];

  @Output() onSelect: EventEmitter<any> = new EventEmitter<any>();
  @Input() expanded: boolean = true;

  @ViewChildren('navItems') verticalNav!: QueryList<NavItemComponent>;

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.expanded = window.innerWidth > 768
  }

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.expanded = window.innerWidth > 768
    setTimeout(() => {
      this.handleNavigation();
    });

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        setTimeout(() => {
          this.handleNavigation();
        });
      }
    });
  }
  // text: string = ''
  handleNavigation() {
    const spliter = this.router.url.split('/');
    const router = spliter[spliter.length - 1];

    let navItem: any = null;

    if (router.includes('-')) {
      let navItems = NAV_ITEMS.filter(item => item.tool.includes(router.split('-')[1])).shift()?.items;


      navItem = navItems?.filter(item => {
        let option = item.options?.filter(option => option?.link == router)
        return option ? option.length > 0 : false;
      }).shift();

    }

    this.verticalNav?.forEach((component: NavItemComponent) => {
      if (component.item.link == router || navItem && component.item.title == navItem.title) {
        component.selected = true;
      } else {
        component.selected = false;
      }
    });
  }
}
