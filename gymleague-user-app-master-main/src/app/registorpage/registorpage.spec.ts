import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Registorpage } from './registorpage';

describe('Registorpage', () => {
  let component: Registorpage;
  let fixture: ComponentFixture<Registorpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Registorpage],
    }).compileComponents();

    fixture = TestBed.createComponent(Registorpage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
