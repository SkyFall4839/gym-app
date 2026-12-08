import { TestBed } from '@angular/core/testing';

import { Planservice } from './planservice';

describe('Planservice', () => {
  let service: Planservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Planservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
