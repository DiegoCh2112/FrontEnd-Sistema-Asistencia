import { TestBed } from '@angular/core/testing';

import { Crearprofesor } from './crearprofesor';

describe('Crearprofesor', () => {
  let service: Crearprofesor;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Crearprofesor);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
