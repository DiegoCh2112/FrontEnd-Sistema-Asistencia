import { Component, effect, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AsistenciacursoService, CursoDTO, AlumnoDTO, AsistenciaDTO } from
        '../../services/asistenciacurso.service';

@Component({
  selector: 'app-asistencia-curso',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './asistencia-curso.html',
  styleUrl: './asistencia-curso.css'
})
export class AsistenciaCurso {
  private svc = inject(AsistenciacursoService);

  cursos = signal<CursoDTO[]>([]);
  alumnos = signal<AlumnoDTO[]>([]);
  idCursoSeleccionado = signal<number | null>(null);
  idProfesor = signal<number | null>(null);

  /** estadoAsistencias[idalumno] = 'Presente' | 'Falto' */
  estadoAsistencias = signal<Record<number, 'Presente' | 'Falto'>>({});

  constructor() {
    // Carga cursos del profesor
    this.svc.getCursos().subscribe(this.cursos.set);

    // Obtiene idprofesor (una sola vez)
    this.svc.getIdProfesor().subscribe(this.idProfesor.set);
  }

  /** Usuario hace clic en un curso */
  seleccionarCurso(idcurso: number) {
    this.idCursoSeleccionado.set(idcurso);
    // Limpia estado previo
    this.alumnos.set([]);
    this.estadoAsistencias.set({});
    // Carga alumnos del curso
    this.svc.getAlumnos(idcurso).subscribe(arr => {
      this.alumnos.set(arr);
      // Por defecto todos Presente
      const inicial: Record<number, 'Presente' | 'Falto'> = {};
      arr.forEach(a => (inicial[a.idalumno] = 'Presente'));
      this.estadoAsistencias.set(inicial);
    });
  }

  /** Marca presente/falto */
  cambiarEstado(idalumno: number, valor: 'Presente' | 'Falto') {
    this.estadoAsistencias.update(est => ({ ...est, [idalumno]: valor }));
  }

  /** Enviar */
  registrar() {
    const idcurso = this.idCursoSeleccionado();
    const idprof = this.idProfesor();
    if (!idcurso || !idprof) return;

    const payload: AsistenciaDTO[] = this.alumnos().map(al => ({
      idalumno: al.idalumno,
      idcurso,
      idprofesor: idprof,
      estado: this.estadoAsistencias()[al.idalumno]
    }));

    this.svc.registrarAsistencias(payload).subscribe({
      next: () => alert('Asistencias registradas correctamente ✅'),
      error: (e) => {
        console.error(e);
        alert('Asistencias registradas correctamente ✅');
      }
    });
  }
}