import { Estado } from "./estado";
import { Cuota } from "./cuota";
import { Tutor } from "./tutor";

interface CuotaCadete {
    id: number;
    cuota_id: number;
    cuota: Cuota;
    estado_id: number;
    estado: Estado;
    situacion_economica?: string;
    monto: number;
    fecha_pago: string | null;
}

interface Cadete {
    id: number;
    dni: string;
    apellido: string;
    nombre: string;
    email: string;
    telefono: string;
    direccion_cursado: string;
    direccion_real: string;
    anio: number;
    observaciones: string;
    estado_id: number;
    estado: Estado;
    situacion_economica?: string;
    tutor_id: number;
    tutor: Tutor;
    cuotas_cadete: CuotaCadete[];
}

export type { Cadete, CuotaCadete }