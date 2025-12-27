import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatriculaService } from '../../services/matricula.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-matricular-alumnos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './matricular-alumnos.html',
  styleUrl: './matricular-alumnos.css'
})
export class MatricularAlumnos implements OnInit {
  form: FormGroup;
  grados: any[] = [];
  selectedFile: File | null = null;

  constructor(private fb: FormBuilder, private matriculaService: MatriculaService) {
    this.form = this.fb.group({
      nombreAlumno: ['', Validators.required],
      apellidoAlumno: ['', Validators.required],
      dniAlumno: ['', Validators.required],
      nombrePadre: ['', Validators.required],
      apellidoPadre: ['', Validators.required],
      dniPadre: ['', Validators.required],
      direccion: ['', Validators.required],
      telefono: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      idgrado: ['', Validators.required],
      foto: [null]
    });
  }

  ngOnInit(): void {
  const token = localStorage.getItem('token');

  if (!token) {
    console.warn('⚠️ No se encontró el token en localStorage. Redirigiendo al login...');
    // Si tienes Router configurado, puedes redirigir:
    // this.router.navigate(['/login']);
    return;
  }

  this.matriculaService.listarGrados().subscribe({
    next: data => this.grados = data,
    error: err => console.error('Error al cargar grados:', err)
  });
}

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.form.get('foto')?.setValue(file);
    }
  }

  onSubmit(): void {
    if (!this.form.valid || !this.selectedFile) {
      alert('Completa todos los campos requeridos y sube una foto.');
      return;
    }

    const formValues = this.form.value;
    const matricula = {
      alumnoCreateDTO: {
        nombre: formValues.nombreAlumno,
        apellido: formValues.apellidoAlumno,
        dni: +formValues.dniAlumno,
        qr: '', // backend lo genera
        padreCreateDTO: {
          nombre: formValues.nombrePadre,
          apellido: formValues.apellidoPadre,
          dni: +formValues.dniPadre,
          direccion: formValues.direccion,
          telefono: formValues.telefono,
          userCreateDTO: {
            correo: formValues.correo
            // ⚠️ contraseña no se envía, backend la genera
          }
        }
      },
      idgrado: +formValues.idgrado
    };

    const formData = new FormData();
    formData.append('file', this.selectedFile); // Foto
    formData.append('matricula', new Blob([JSON.stringify(matricula)], { type: 'application/json' }));

    this.matriculaService.registrarMatricula(formData).subscribe({
      next: () => alert('¡Matrícula enviada correctamente!'),
      error: err => alert('Error al enviar la matrícula: ' + err.message)
    });
  }
}
