import { Component, ElementRef, HostListener, Input, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { AuthService } from 'src/app/@core/auth/auth.service';
import { ENVIRONMENT_ITEMS } from 'src/app/environments';
import { NavItemComponent } from '../components/nav/nav-item/nav-item.component';
import { NAV_ITEMS } from 'src/app/nav';

@Component({
  selector: 'genesis-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  @HostListener('window:resize', ['$event'])
  onWindowResize() {
    this.environments = ENVIRONMENT_ITEMS.slice();
    this.displayNav = false;
  }

  @ViewChild('nav') nav: any;

  @Input() items: Array<any> = [];

  environments = ENVIRONMENT_ITEMS.slice();
  environmentIndex = 0;

  dropdownOptions = [
    { identifier: 'company', title: `Empresa: ${this.authService.clientId}` },
    { identifier: 'user', title: this.authService.username },
    { identifier: 'date_time', title: 'ge-current-date' },
    { identifier: 'version', title: 'V 2.0.10' },
    { identifier: 'config', title: 'Configurações' },
    { identifier: 'logout', title: 'Sair', onClick: () => this.authService.logout() },
  ];

  displayNav: boolean = false;

  constructor(public router: Router, public authService: AuthService, private elementRef: ElementRef) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        setTimeout(() => {
          this.scrollToTop()
        });
      }
    });
  }

  ngOnInit(): void {
  }

  select(item: any) {
    if (this.isMobile) {
      this.displayNav = false;
    }

    // if (item.options) {
    //   item.selected = !item.selected ?? true;
    //   return;
    // }

    // this.router.navigate([item.link]);
  }

  get isMobile() {
    return window.innerWidth < 768;
  }

  scrollRight() {
    if (this.environmentIndex == 2) {
      return;
    }

    this.environmentIndex++;
    this.environments = this.environments.slice(this.environmentIndex, ENVIRONMENT_ITEMS.length);
  }

  scrollLeft() {
    if (this.environmentIndex === 0) {
      return;
    }

    this.environmentIndex--;
    this.environments = ENVIRONMENT_ITEMS.slice(this.environmentIndex, ENVIRONMENT_ITEMS.length);
  }


  private scrollToTop() {
    this.elementRef.nativeElement
      .querySelector('main')
      .scroll({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
  }

}
