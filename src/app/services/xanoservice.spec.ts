import { TestBed } from '@angular/core/testing';

import { Xanoservice } from './xanoservice';

describe('Xanoservice', () => {
  let service: Xanoservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Xanoservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
