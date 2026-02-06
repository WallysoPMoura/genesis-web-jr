import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Table066Component } from './table.component';

describe('Table066Component', () => {
  let component: Table066Component;
  let fixture: ComponentFixture<Table066Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Table066Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Table066Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
