import { Component, OnInit } from '@angular/core';
import {
  NonNullableFormBuilder,
  Validators,
  FormGroup,
  FormControl,
  ReactiveFormsModule
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CrearCursoService } from '../../services/crearcurso.service';
import { CursoCreateDTO } from '../../models/CursoCreateDTO';

interface Grado   { idgrado: number;  grado: string; }
interface Profesor { idprofesor: number; nombre: string; apellido: string; }

@Component({
  selector: 'app-crear-curso',
  templateUrl: './crear-curso.html',
  styleUrls: ['./crear-curso.css'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule] // permite *ngFor y directivas de formularios
})
export class CrearCurso implements OnInit {

  grados: Grado[] = [];
  profesores: Profesor[] = [];

  form: FormGroup<{
    nombrecurso: FormControl<string>;
    idgrado:     FormControl<number | null>;
    idprofesor:  FormControl<number | null>;
  }>;

  constructor(
    private fb: NonNullableFormBuilder,
    private api: CrearCursoService
  ) {
    // Valor inicial null ⇒ el select muestra “Seleccione…”
    this.form = this.fb.group({
      nombrecurso: this.fb.control('',  { validators: Validators.required }),
      idgrado:     this.fb.control<number | null>(null, { validators: Validators.required }),
      idprofesor:  this.fb.control<number | null>(null, { validators: Validators.required }),
    });
  }

  ngOnInit(): void {
    this.api.listarGrados().subscribe({
      next: (data) => this.grados = data,
      error: (err) => console.error('Error grados', err)
    });

    this.api.listarProfesores().subscribe({
      next: (data) => this.profesores = data,
      error: (err) => console.error('Error profesores', err)
    });
  }

  submit(): void {
    if (this.form.invalid) return;

    const raw = this.form.getRawValue(); // { nombrecurso, idgrado, idprofesor }

    // Convertimos seguro a number
    const payload: CursoCreateDTO = {
      nombrecurso: raw.nombrecurso.trim(),
      idgrado:     Number(raw.idgrado),
      idprofesor:  Number(raw.idprofesor)
    };

    this.api.crearCurso(payload).subscribe({
      next: () => {
        alert('Curso creado exitosamente');
        this.form.reset();
      },
      error: (e) => console.error('Error al crear curso', e)
    });
  }
}