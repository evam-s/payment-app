import { TestBed } from '@angular/core/testing';

import { Eventlog } from './eventlog';

describe('Eventlog', () => {
  let service: Eventlog;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Eventlog);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
