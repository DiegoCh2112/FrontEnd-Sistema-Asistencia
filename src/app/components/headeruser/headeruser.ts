import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-headeruser',
  imports: [RouterModule],
  templateUrl: './headeruser.html',
  styleUrl: './headeruser.css'
})
export class Headeruser {
  constructor(private loginService: LoginService, private router: Router) {}

  cerrarSesion(): void {
    this.loginService.logout();
  }

}
