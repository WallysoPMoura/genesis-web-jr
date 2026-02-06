import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Actions066Component } from './actions.component';

describe('Actions066Component', () => {
  let component: Actions066Component;
  let fixture: ComponentFixture<Actions066Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Actions066Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Actions066Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
