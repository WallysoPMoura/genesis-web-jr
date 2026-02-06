import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillsToPayComponent } from './bills-to-pay.component';

describe('BillsToPayComponent', () => {
  let component: BillsToPayComponent;
  let fixture: ComponentFixture<BillsToPayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BillsToPayComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BillsToPayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
