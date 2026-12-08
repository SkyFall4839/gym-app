import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Backheader } from './backheader';

describe('Backheader', () => {
  let component: Backheader;
  let fixture: ComponentFixture<Backheader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Backheader],
    }).compileComponents();

    fixture = TestBed.createComponent(Backheader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
