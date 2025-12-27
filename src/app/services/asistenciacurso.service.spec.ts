import { TestBed } from '@angular/core/testing';

import { Asistenciacurso } from './asistenciacurso.service';

describe('Asistenciacurso', () => {
  let service: Asistenciacurso;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Asistenciacurso);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
