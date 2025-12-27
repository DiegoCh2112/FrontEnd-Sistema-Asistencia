import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-headerprofesor',
  imports: [RouterModule],
  templateUrl: './headerprofesor.html',
  styleUrl: './headerprofesor.css'
})
export class Headerprofesor {
  constructor(private loginService: LoginService, private router: Router) {}
  
    cerrarSesion(): void {
      this.loginService.logout();
    }
}
