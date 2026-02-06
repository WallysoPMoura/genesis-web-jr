import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fer049Component } from './fer-050102007.component';

describe('Fer049Component', () => {
  let component: Fer049Component;
  let fixture: ComponentFixture<Fer049Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Fer049Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fer049Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
