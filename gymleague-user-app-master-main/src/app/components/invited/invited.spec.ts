import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Invited } from './invited';

describe('Invited', () => {
  let component: Invited;
  let fixture: ComponentFixture<Invited>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Invited],
    }).compileComponents();

    fixture = TestBed.createComponent(Invited);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
