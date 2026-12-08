import { TestBed } from '@angular/core/testing';

import { Exerciseservice } from './exerciseservice';

describe('Exerciseservice', () => {
  let service: Exerciseservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Exerciseservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
