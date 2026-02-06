import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fer020201001Component } from './fer-020201001.component';

describe('Fer020201001Component', () => {
  let component: Fer020201001Component;
  let fixture: ComponentFixture<Fer020201001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Fer020201001Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fer020201001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
