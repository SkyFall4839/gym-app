import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Authent } from './authent';

describe('Authent', () => {
  let component: Authent;
  let fixture: ComponentFixture<Authent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Authent],
    }).compileComponents();

    fixture = TestBed.createComponent(Authent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
