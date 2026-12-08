import { TestBed } from '@angular/core/testing';

import { Getprofiles } from './profileservice';

describe('Getprofiles', () => {
  let service: Getprofiles;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Getprofiles);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
