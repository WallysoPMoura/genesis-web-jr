import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Crumb } from 'src/app/@core/intefaces/breadcrumb-interface';


@Component({
  selector: 'ge-card-aside',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardAsideComponent implements OnInit {

  @Input('title') title: string | undefined;
  @Input('route') route: Array<Crumb> | undefined;

  @Input('justify') justify: string = 'initial';

  ngOnInit(): void {
  }

}
