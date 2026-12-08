import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chatoverview } from './chatoverview';

describe('Chatoverview', () => {
  let component: Chatoverview;
  let fixture: ComponentFixture<Chatoverview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chatoverview],
    }).compileComponents();

    fixture = TestBed.createComponent(Chatoverview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
