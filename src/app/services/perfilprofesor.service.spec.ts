import { TestBed } from '@angular/core/testing';

import { Perfilprofesor } from './perfilprofesor';

describe('Perfilprofesor', () => {
  let service: Perfilprofesor;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Perfilprofesor);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
