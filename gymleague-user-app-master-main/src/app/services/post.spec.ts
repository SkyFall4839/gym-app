import { TestBed } from '@angular/core/testing';

import { Feedservice } from './feedservice';

describe('Feedservice', () => {
  let service: Feedservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Feedservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
