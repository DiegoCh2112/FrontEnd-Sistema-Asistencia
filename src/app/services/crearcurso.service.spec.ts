import { TestBed } from '@angular/core/testing';

import { Crearcurso } from './crearcurso.service';

describe('Crearcurso', () => {
  let service: Crearcurso;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Crearcurso);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
