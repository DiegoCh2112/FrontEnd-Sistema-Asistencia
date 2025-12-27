import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfesorCreateDTO } from '../../models/ProfesorCreateDTO';
import { Crearprofesor } from '../../services/crearprofesor.service';

@Component({
  selector: 'app-crear-profesor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crear-profesor.html',
  styleUrls: ['./crear-profesor.css'],
})
export class CrearProfesor {
  profesor: ProfesorCreateDTO = {
    nombre: '',
    apellido: '',
    dni: 0,
    telefono: 0,
    especialidad: '',
    userCreateDTO: {
      correo: '',
    },
  };

  constructor(private crearProfesorService: Crearprofesor) {}

  crearProfesor() {
    this.crearProfesorService.crearProfesor(this.profesor).subscribe({
      next: (res) => alert('Profesor creado exitosamente'),
      error: (err) => alert('Error al crear profesor: ' + err.error.message),
    });
  }
}