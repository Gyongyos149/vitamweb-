import { TestBed } from '@angular/core/testing';

import { ServiceShared/auth } from './service.shared/auth';

describe('ServiceShared/auth', () => {
  let service: ServiceShared/auth;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceShared/auth);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
