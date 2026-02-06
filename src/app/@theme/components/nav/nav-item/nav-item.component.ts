import { animate, query, sequence, stagger, style, transition, trigger } from '@angular/animations';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'ge-navItem',
  templateUrl: './nav-item.component.html',
  styleUrls: ['./nav-item.component.scss'],
  animations: [
    trigger('slide', [
      transition(':enter', [
        style({ height: 0, overflow: "hidden" }),
        sequence([
          animate("200ms", style({ height: "*" })),
          query("li", [
            stagger(-50, [
              animate("400ms ease", style({ opacity: 1, transform: "none" }))
            ])
          ])
        ])
      ]),
      transition(':leave', [
        style({ overflow: "hidden" }),
        animate(200, style({ height: 0 }))
      ]),
    ]),
  ]
})
export class NavItemComponent implements OnInit {

  @Input() item: any;
  @Input() selected: boolean = false;

  @Output() onSelect: EventEmitter<any> = new EventEmitter<any>();

  userToggled: boolean = false;
  autoExpanded: boolean = false;

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updateAutoExpansion();
    });
  }

  ngOnInit(): void {
    this.updateAutoExpansion();
  }

  select(option?: any) {
    if (option && option.link) {
      this.onSelect.emit(option);
      this.router.navigate([option.link.startsWith('fer-') ? 'tools' : '', option.link]);
    } else if (this.item.options) {
      this.userToggled = true;
      this.selected = !this.selected;
    } else {
      this.onSelect.emit(this.item);
      this.router.navigate([this.item.link]);
    }
  }

  get tool() {
    const spliter = this.router.url.split('/');
    return spliter[spliter.length - 1];
  }

  hasSelectedChild(): boolean {
    if (!this.item.options) {
      return false;
    }
    return this.checkOptionsRecursively(this.item.options);
  }

  private checkOptionsRecursively(options: any[]): boolean {
    for (const option of options) {
      if (!option.options && option.link === this.tool) {
        return true;
      }
      if (option.options && this.checkOptionsRecursively(option.options)) {
        return true;
      }
    }
    return false;
  }

  private updateAutoExpansion(): void {
    const hasSelected = this.hasSelectedChild();

    if (!this.userToggled) {
      this.autoExpanded = hasSelected;
      this.selected = hasSelected;
    }
  }

  get shouldBeExpanded(): boolean {
    if (this.userToggled) {
      return this.selected;
    }

    return this.autoExpanded;
  }

  handleClick(item: any): void {
  if (item.options) {
    this.userToggled = true;
    this.selected = !this.selected;
  } else {
    this.select(item);
  }
}

}
