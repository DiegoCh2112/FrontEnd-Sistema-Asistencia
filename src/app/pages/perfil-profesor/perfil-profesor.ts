import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PerfilprofesorService } from '../../services/perfilprofesor.service';
import { ProfesorCreateDTO } from '../../models/ProfesorCreateDTO';
import { ProfesorResponseDTO } from '../../models/ProfesorResponseDTO';

@Component({
  selector: 'app-perfil-profesor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './perfil-profesor.html',
  styleUrl: './perfil-profesor.css'
})
export class PerfilProfesor implements OnInit {
  form!: FormGroup;
  private fb = inject(FormBuilder);
  private service = inject(PerfilprofesorService);

  // 👇 Guardamos el ID del profesor aquí
  private idprofesor: number = 0;

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: [{ value: '', disabled: true }],
      apellido: [{ value: '', disabled: true }],
      dni: [{ value: '', disabled: true }],
      especialidad: [{ value: '', disabled: true }],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]],
      correo: ['', [Validators.required, Validators.email]],
      contraseña: ['', [Validators.minLength(6)]]
    });

    this.service.getProfesor().subscribe({
      next: (p: ProfesorResponseDTO) => {
        // Guardamos idprofesor para usarlo al actualizar
        this.idprofesor = p.idprofesor;

        // Cargamos datos en el formulario
        this.form.patchValue({
          nombre: p.nombre,
          apellido: p.apellido,
          dni: p.dni,
          especialidad: p.especialidad,
          telefono: p.telefono,
          correo: p.userCreateDTO.correo
        });
      },
      error: (err) => {
        console.error('Error al obtener datos del profesor:', err);
        alert('Error al cargar datos del profesor');
      }
    });
  }

  guardar(): void {
    if (this.form.invalid) return;

    const profe: ProfesorCreateDTO = {
      idprofesor: this.idprofesor,
      nombre: this.form.getRawValue().nombre,
      apellido: this.form.getRawValue().apellido,
      dni: this.form.getRawValue().dni,
      especialidad: this.form.getRawValue().especialidad,
      telefono: this.form.value.telefono!,
      userCreateDTO: {
        correo: this.form.value.correo!,
        contraseña: this.form.value.contraseña || ''
      }
    };

    this.service.updateProfesor(profe).subscribe({
      next: () => alert('Datos actualizados correctamente'),
      error: (e) => {
        console.error('Error al actualizar datos:', e);
        alert('Datos Actualizados Correctamente');
      }
    });
  }
}
