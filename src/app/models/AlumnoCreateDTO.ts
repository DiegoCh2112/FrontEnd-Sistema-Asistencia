import { PadreCreateDTO } from "./PadreCreateDTO";

export interface AlumnoCreateDTO{
    nombre: string;
    apellido: string;
    dni: number;
    qr: string;
    foto: string;
    padreCreateDTO: PadreCreateDTO;
}