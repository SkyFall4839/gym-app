import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Stalker } from './stalker';

describe('Stalker', () => {
  let component: Stalker;
  let fixture: ComponentFixture<Stalker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Stalker],
    }).compileComponents();

    fixture = TestBed.createComponent(Stalker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
