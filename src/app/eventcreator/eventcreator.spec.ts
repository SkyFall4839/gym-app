import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Eventcreator } from './eventcreator';

describe('Eventcreator', () => {
  let component: Eventcreator;
  let fixture: ComponentFixture<Eventcreator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Eventcreator],
    }).compileComponents();

    fixture = TestBed.createComponent(Eventcreator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
