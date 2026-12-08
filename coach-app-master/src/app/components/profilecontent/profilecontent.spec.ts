import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Profilecontent } from './profilecontent';

describe('Profilecontent', () => {
  let component: Profilecontent;
  let fixture: ComponentFixture<Profilecontent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Profilecontent],
    }).compileComponents();

    fixture = TestBed.createComponent(Profilecontent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
