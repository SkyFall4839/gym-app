import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Planer } from './planer';

describe('Planer', () => {
  let component: Planer;
  let fixture: ComponentFixture<Planer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Planer],
    }).compileComponents();

    fixture = TestBed.createComponent(Planer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
