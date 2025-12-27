import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

/** Respuesta mínima que envía el backend netito*/
export interface AuthResponse {
  token: string;
  iduser: number;
}

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private readonly loginUrl = 'http://localhost:8080/api/auth/login';

  constructor(private http: HttpClient) {}

  /**
   * Realiza el login y guarda token + id en localStorage.
   * Los roles se extraen del JWT cada vez que se necesiten mmhvo.
   */
  login(correo: string, contraseña: string): Observable<AuthResponse> {
    const body = { correo, contraseña };

    return this.http.post<AuthResponse>(this.loginUrl, body).pipe(
      tap((res) => this.guardarDatosSesion(res.token, res.iduser))
    );
  }

  /** Guarda token e id de usuario chamo */
  private guardarDatosSesion(token: string, iduser: number): void {
    localStorage.setItem('token', token);
    localStorage.setItem('iduser', iduser.toString());
  }

  /** Devuelve el token almacenado o null */
  obtenerToken(): string | null {
    return localStorage.getItem('token');
  }

  /** Decodifica el JWT almacenado y devuelve los roles, no es necesario por lo que veo, ya que el backend es el que se encarga de la autenticacion y autorizacion */
  obtenerRoles(): string[] {
    const token = this.obtenerToken();
    if (!token) return [];
    try {
      const payload: any = jwtDecode(token);
      return payload.roles || payload.authorities || [];
    } catch {
      return [];
    }
  }

  getIdUser(): number | null {
  const id = localStorage.getItem('iduser');
  return id ? parseInt(id, 10) : null;
}

  /** Cierra sesión limpiando el storage esto va en todos los cerrar sesion de los sidebar */
  logout(): void {
    localStorage.clear();
  }
}