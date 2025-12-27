import { UserCreateDTO } from "./UserCreateDTO";

export interface ProfesorResponseDTO {
    idprofesor: number;
    nombre: string;
    apellido: string;
    dni: number;
    telefono: number;
    especialidad: string;
    userCreateDTO: UserCreateDTO;
}