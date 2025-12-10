import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Wel } from './wel';

describe('Wel', () => {
  let component: Wel;
  let fixture: ComponentFixture<Wel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Wel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Wel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
