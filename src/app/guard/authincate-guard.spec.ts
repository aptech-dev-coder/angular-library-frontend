import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { authincateGuard } from './authincate-guard';

describe('authincateGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => authincateGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
