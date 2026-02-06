import { animate, style, transition, trigger } from '@angular/animations';
import { Component, ElementRef, HostListener, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface optionItem {
  identifier: string;
  title: string;
  onClick?: () => void;
}

@Component({
  selector: 'genesis-avatar-dropdown',
  templateUrl: './avatar-dropdown.component.html',
  styleUrls: ['./avatar-dropdown.component.scss'],
  animations: [
    trigger('slideUpDown', [
      transition(':enter', [style({ height: 0 }), animate(100)]),
      transition(':leave', [animate(100, style({ height: 0 }))]),
    ])
  ],
})
export class AvatarDropdownComponent implements OnInit {

  @Input('options') options: Array<optionItem> = [{ identifier: 'opcao_padrao', title: 'Defina suas opções :)' }];
  @Input('displayName') displayName!: string;

  opened: boolean = false;

  @HostListener('document:click', ['$event'])
  @HostListener('document:scroll', ['$event'])
  clickout(event: { target: any; }) {
    if (this.opened && !this.ref.nativeElement.contains(event.target)) {
      this.opened = false;
    }
  }

  constructor(private ref: ElementRef, private router: Router) { }

  ngOnInit(): void { }

  clickOption(option: optionItem) {
    this.opened = false;
    if (option.onClick) {
      option.onClick.call(this);
    }
  }

  get date() {
    let date = new Date();
    let day = date.getDate();
    let month = (date.getMonth() + 1).toString().padStart(2, '0');
    let year = date.getFullYear();
    let hour = (date.getHours()).toString().padStart(2, '0');
    let minutes = (date.getMinutes()).toString().padStart(2, '0');

    return `${day}/${month}/${year} às ${hour}:${minutes}`;
  }

}
