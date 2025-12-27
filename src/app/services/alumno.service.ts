import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AlumnoDTO } from '../models/AlumnoDTO';

@Injectable({
  providedIn: 'root'
})
export class AlumnoService {

  private apiUrl = 'http://localhost:8080/api/admin/asistencia';


  constructor(private http: HttpClient) { }

  getAlumnoByDni(dni:number): Observable<AlumnoDTO>{
    return this.http.get<AlumnoDTO>(`${this.apiUrl}/${dni}`);
  }

  enviarAlertas() {
  return this.http.get('http://localhost:8080/api/admin/cerrarAsistencias', { responseType: 'text' });
}
}
