import { TestBed } from '@angular/core/testing';

import { Formresult } from './formresult';

describe('Formresult', () => {
  let service: Formresult;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Formresult);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
