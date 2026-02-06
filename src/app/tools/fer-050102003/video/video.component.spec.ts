import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Video066Component } from './video.component';

describe('Video066Component', () => {
  let component: Video066Component;
  let fixture: ComponentFixture<Video066Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Video066Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Video066Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
