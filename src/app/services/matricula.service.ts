import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MatriculaService {
  private baseUrl = 'http://localhost:8080/api/admin';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    if (!token) {
      console.warn('⚠️ No se encontró el token en localStorage.');
      return new HttpHeaders(); // o puedes lanzar error si es crítico
    }

    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  registrarMatricula(formData: FormData) {
    const headers = this.getAuthHeaders();

    return this.http.post(`${this.baseUrl}/matricular`, formData, {
      headers,
      responseType: 'text' as 'json'
    });
  }

  listarGrados() {
    const headers = this.getAuthHeaders();

    return this.http.get<any[]>(`${this.baseUrl}/listarGrados`, { headers });
  }
}