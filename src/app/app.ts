import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoginService } from './services/login.service';
import { Headerprofesor } from './components/headerprofesor/headerprofesor';
import { Headeruser } from './components/headeruser/headeruser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    Header,
    Headerprofesor,
    Headeruser,
    Footer,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'ProyectoIntegrador2';

  protected showHeader = signal(true);
  protected rol = signal<string>(''); // 👈 nuevo estado reactivo
  private router = inject(Router);
  private loginService = inject(LoginService);

  constructor() {
    // Escucha cambios de ruta
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        const isLogin = event.urlAfterRedirects.includes('/login');
        this.showHeader.set(!isLogin);

        if (!isLogin) {
          const roles = this.loginService.obtenerRoles();
          if (roles.includes('ROLE_ADMIN')) this.rol.set('admin');
          else if (roles.includes('ROLE_PROFESOR')) this.rol.set('profesor');
          else if (roles.includes('ROLE_USER')) this.rol.set('user');
          else this.rol.set('');
        }
      }
    });
  }
}