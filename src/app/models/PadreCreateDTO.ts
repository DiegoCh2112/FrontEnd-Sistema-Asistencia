import { UserCreateDTO } from "./UserCreateDTO";

export interface PadreCreateDTO {
    nombre: string;
    apellido: string;
    dni: number;
    direccion: string;
    telefono: number;
    userCreateDTO: UserCreateDTO;
}