import { UserCreateDTO } from "./UserCreateDTO";
import {ProfesorResponseDTO} from "../models/ProfesorResponseDTO";

export interface ProfesorCreateDTO{
    idprofesor?: number;
    nombre: string;
    apellido: string
    dni: number;
    telefono: number;
    especialidad: string;
    userCreateDTO: UserCreateDTO;

}