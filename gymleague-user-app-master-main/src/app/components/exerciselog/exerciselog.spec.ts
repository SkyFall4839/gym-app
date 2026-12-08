import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Exerciselog } from './exerciselog';

describe('Exerciselog', () => {
  let component: Exerciselog;
  let fixture: ComponentFixture<Exerciselog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exerciselog],
    }).compileComponents();

    fixture = TestBed.createComponent(Exerciselog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
