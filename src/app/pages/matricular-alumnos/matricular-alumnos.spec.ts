import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatricularAlumnos } from './matricular-alumnos';

describe('MatricularAlumnos', () => {
  let component: MatricularAlumnos;
  let fixture: ComponentFixture<MatricularAlumnos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatricularAlumnos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatricularAlumnos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
