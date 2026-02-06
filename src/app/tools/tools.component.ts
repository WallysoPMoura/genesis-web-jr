import { Component, OnInit } from '@angular/core';
import { ToolService } from '../@core/services/tool.service';
import { AuthService } from '../@core/auth/auth.service';

@Component({
  selector: 'ge-tools',
  template: `<genesis-layout [items]="this.toolService.items">
                <router-outlet (activate)="onActivate($event)"></router-outlet>
              </genesis-layout>`,
})
export class ToolsComponent implements OnInit {

  constructor(
    private authService: AuthService,
    public toolService: ToolService,

  ) { }

  ngOnInit(): void {}

  onActivate(component: Component) {
    if (this.authService.isAccessTokenInvalido()) return;
  }



}
