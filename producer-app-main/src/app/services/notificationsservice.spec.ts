import { TestBed } from '@angular/core/testing';

import { Notificationsservice } from './notificationsservice';

describe('Notificationsservice', () => {
  let service: Notificationsservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Notificationsservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
