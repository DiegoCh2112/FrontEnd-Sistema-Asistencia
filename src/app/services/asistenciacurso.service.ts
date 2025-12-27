import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { LoginService } from './login.service';

export interface CursoDTO {
  idcurso: number;
  nombrecurso: string;
}

export interface AlumnoDTO {
  idalumno: number;
  nombre: string;
  apellido: string;
}

export interface AsistenciaDTO {
  idalumno: number;
  idcurso: number;
  idprofesor: number;
  estado: 'Presente' | 'Falto';
}

@Injectable({ providedIn: 'root' })
export class AsistenciacursoService {
  private api = 'http://localhost:8080/api/profe';

  constructor(private http: HttpClient, private login: LoginService) {}

  /** Lista cursos del profesor (por iduser del login) */
  getCursos(): Observable<CursoDTO[]> {
    const iduser = this.login.getIdUser();
    return this.http.get<CursoDTO[]>(`${this.api}/listarCursos/${iduser}`);
  }

  /** Alumnos por curso */
  getAlumnos(idcurso: number): Observable<AlumnoDTO[]> {
    return this.http.get<AlumnoDTO[]>(`${this.api}/listarPorCurso/${idcurso}`)
      .pipe(
        map(arr => arr.map(a => ({
            idalumno: a.idalumno,
            nombre: a.nombre,
            apellido: a.apellido
        })))
      );
  }

  /** Devuelve idprofesor usando iduser */
  getIdProfesor(): Observable<number> {
    const iduser = this.login.getIdUser();
    return this.http.get<number>(`${this.api}/verIdProfe/${iduser}`);
  }

  /** Envía el array de asistencias */
  registrarAsistencias(payload: AsistenciaDTO[]): Observable<any> {
    return this.http.post(`${this.api}/registrarAsistencias`, payload);
  }
}
