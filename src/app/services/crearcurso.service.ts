import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CursoCreateDTO } from '../models/CursoCreateDTO';

@Injectable({ providedIn: 'root' })
export class CrearCursoService {

  private readonly baseUrl = 'http://localhost:8080/api/admin';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    if (!token) {
      console.warn('⚠️ No se encontró el token en localStorage.');
      return new HttpHeaders();
    }

    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  crearCurso(body: CursoCreateDTO): Observable<string> {
    const headers = this.getAuthHeaders();
    return this.http.post<string>(
      `${this.baseUrl}/createCurso`,
      body,
      { headers, responseType: 'text' as 'json' }
    );
  }

  listarGrados(): Observable<any[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<any[]>(`${this.baseUrl}/listarGrados`, { headers });
  }

  listarProfesores(): Observable<any[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<any[]>(`${this.baseUrl}/listarProfesores`, { headers });
  }
}