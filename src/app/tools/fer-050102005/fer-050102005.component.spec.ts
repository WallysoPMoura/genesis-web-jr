import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fer044Component } from './fer-044.component';

describe('Fer044Component', () => {
  let component: Fer044Component;
  let fixture: ComponentFixture<Fer044Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Fer044Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fer044Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
