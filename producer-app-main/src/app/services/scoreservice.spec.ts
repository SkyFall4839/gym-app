import { TestBed } from '@angular/core/testing';

import { Scoreservice } from './scoreservice';

describe('Scoreservice', () => {
  let service: Scoreservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Scoreservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
