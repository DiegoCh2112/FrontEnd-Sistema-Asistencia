import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  constructor(private loginService: LoginService, private router: Router) {}

  cerrarSesion(): void {
    this.loginService.logout();
  }
}
