import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProfesorCreateDTO } from '../models/ProfesorCreateDTO';

@Injectable({
  providedIn: 'root'
})
export class Crearprofesor {

  /**  URL base para todos los endpoints protegidos por rol ADMIN */
  private readonly baseUrl = 'http://localhost:8080/api/admin';

  constructor(private http: HttpClient) {}

  /** Obtiene las cabeceras con el JWT guardado tras el login */
  private getAuthHeaders(): HttpHeaders {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    if (!token) {
      console.warn('⚠️  No se encontró el token en localStorage.');
      return new HttpHeaders();          
    }

    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  /** Envía el DTO */
  crearProfesor(dto: ProfesorCreateDTO): Observable<string> {
    const headers = this.getAuthHeaders();

    return this.http.post<string>(
      `${this.baseUrl}/createProfesor`,
      dto,
      {
        headers,
        /** Indicamos que el backend devuelve texto plano ("Created!") */
        responseType: 'text' as 'json'
      }
    );
  }
}
