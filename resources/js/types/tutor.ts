import { Cadete } from "./cadete";

export interface Tutor {
    id: number;
    dni: string;
    apellido: string;
    nombre: string;
    email: string;
    telefono: string;
    direccion: string;
    observaciones: string;
    cadetes: Cadete[];
}