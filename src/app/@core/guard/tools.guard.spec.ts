import { TestBed } from '@angular/core/testing';

import { ToolsGuard } from './tools.guard';

describe('ToolsGuard', () => {
  let guard: ToolsGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(ToolsGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
