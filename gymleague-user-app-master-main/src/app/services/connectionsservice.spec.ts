import { TestBed } from '@angular/core/testing';

import { Frindesservicer } from './connectionsservice';

describe('Frindesservicer', () => {
  let service: Frindesservicer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Frindesservicer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
