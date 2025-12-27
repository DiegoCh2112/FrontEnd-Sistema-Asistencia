import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AsistenciaGeneral } from './pages/asistencia-general/asistencia-general';
import { MatricularAlumnos } from './pages/matricular-alumnos/matricular-alumnos';
import { CrearCurso } from './pages/crear-curso/crear-curso';
import { CrearProfesor } from './pages/crear-profesor/crear-profesor';
import { LoginComponent } from './pages/login/login';
import { PerfilProfesor } from './pages/perfil-profesor/perfil-profesor';
import { AsistenciaCurso } from './pages/asistencia-curso/asistencia-curso';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'home', component: Home, canActivate: [AuthGuard] },
    {path: 'asistenciageneral', component:AsistenciaGeneral, canActivate: [AuthGuard]},
    {path: 'matricular', component:MatricularAlumnos, canActivate: [AuthGuard]},
    {path: 'crearcurso', component:CrearCurso, canActivate: [AuthGuard]},
    {path: 'crearprofesor', component:CrearProfesor, canActivate: [AuthGuard]},
    {path: 'asistenciageneral/:dni', component: AsistenciaGeneral, canActivate: [AuthGuard]},
    {path: 'login', component: LoginComponent},
    {path: 'perfilprofesor', component: PerfilProfesor, canActivate: [AuthGuard]},
    {path: 'asistenciacurso', component: AsistenciaCurso, canActivate: [AuthGuard]},
    {path: '**', redirectTo:''}
];
