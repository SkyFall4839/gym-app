import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Personesheader } from './personesheader';

describe('Personesheader', () => {
  let component: Personesheader;
  let fixture: ComponentFixture<Personesheader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Personesheader],
    }).compileComponents();

    fixture = TestBed.createComponent(Personesheader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
