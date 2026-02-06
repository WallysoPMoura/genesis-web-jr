import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Table020101001Component } from './table.component';



describe('TableComponent', () => {
  let component: Table020101001Component;
  let fixture: ComponentFixture<Table020101001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Table020101001Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Table020101001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
