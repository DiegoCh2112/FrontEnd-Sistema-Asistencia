import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsistenciaCurso } from './asistencia-curso';

describe('AsistenciaCurso', () => {
  let component: AsistenciaCurso;
  let fixture: ComponentFixture<AsistenciaCurso>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsistenciaCurso]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsistenciaCurso);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
