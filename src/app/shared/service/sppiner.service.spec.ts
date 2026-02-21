import { TestBed } from '@angular/core/testing';

import { SppinerService } from './sppiner.service';

describe('SppinerService', () => {
  let service: SppinerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SppinerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
