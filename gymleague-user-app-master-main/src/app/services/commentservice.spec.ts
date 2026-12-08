import { TestBed } from '@angular/core/testing';

import { Commentservice } from './commentservice';

describe('Commentservice', () => {
  let service: Commentservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Commentservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
