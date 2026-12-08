import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chattemplate } from './chattemplate';

describe('Chattemplate', () => {
  let component: Chattemplate;
  let fixture: ComponentFixture<Chattemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chattemplate],
    }).compileComponents();

    fixture = TestBed.createComponent(Chattemplate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
