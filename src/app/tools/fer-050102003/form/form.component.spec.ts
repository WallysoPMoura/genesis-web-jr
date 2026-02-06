import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Form040Component } from './form.component';

describe('Form040Component', () => {
  let component: Form040Component;
  let fixture: ComponentFixture<Form040Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Form040Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Form040Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
