import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  correo = '';
  contrasena = '';

  private router = inject(Router);
  private loginService = inject(LoginService);

  iniciarSesion() {
    this.loginService.login(this.correo, this.contrasena).subscribe({
      next: () => {
        const roles = this.loginService.obtenerRoles();   // ← ya vienen del token
        if (roles.includes('ROLE_ADMIN')) {
          this.router.navigate(['home']);
        } else if (roles.includes('ROLE_PROFESOR')) {
          this.router.navigate(['perfilprofesor']);
        } else {
          this.router.navigate(['perfiluser']);            // ruta para ROLE_USER
        }
      },
      error: () => {
        alert('Credenciales incorrectas');
      }
    });
  }
}