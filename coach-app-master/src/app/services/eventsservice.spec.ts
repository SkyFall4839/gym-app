import { TestBed } from '@angular/core/testing';

import { Ieventsservicer } from './eventsservice';

describe('Ieventsservicer', () => {
  let service: Ieventsservicer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Ieventsservicer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
