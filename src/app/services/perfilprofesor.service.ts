import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProfesorResponseDTO } from '../models/ProfesorResponseDTO';
import { ProfesorCreateDTO } from '../models/ProfesorCreateDTO';
import { LoginService } from './login.service';

@Injectable({ providedIn: 'root' })
export class PerfilprofesorService {
  private apiUrl = 'http://localhost:8080/api/profe';

  constructor(private http: HttpClient, private login: LoginService) {}

  /** Trae los datos del profesor usando el id almacenado en localStorage */
  getProfesor(): Observable<ProfesorResponseDTO> {
    const iduser = this.login.getIdUser();
    if (iduser === null) throw new Error('iduser no encontrado');
    const headers = this.buildHeaders();
    return this.http.get<ProfesorResponseDTO>(
      `${this.apiUrl}/verProfesor/${iduser}`,
      { headers }
    );
  }

  /** Envía los datos actualizados (teléfono, correo, contraseña) */
  updateProfesor(profe: ProfesorCreateDTO): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.put(`${this.apiUrl}/updateProfe`, profe, { headers });
}

  private buildHeaders(): HttpHeaders {
    const token = this.login.obtenerToken();
    if (!token) throw new Error('Token no encontrado');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }
}
