import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Jobstatus } from './jobstatus';

describe('Jobstatus', () => {
  let component: Jobstatus;
  let fixture: ComponentFixture<Jobstatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jobstatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Jobstatus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
