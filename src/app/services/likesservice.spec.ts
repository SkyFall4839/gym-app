import { TestBed } from '@angular/core/testing';

import { Likesservice } from './likesservice';

describe('Likesservice', () => {
  let service: Likesservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Likesservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
