import { Escuela } from '../../../domain/enums/Escuela';

export interface UpdateEconomistaCommand {
  id: string;
  slug: string;
  nombre: string;
  anioNacimiento?: number | null;
  anioFallecimiento?: number | null;
  pais?: string | null;
  escuela: Escuela;
  fotoUrl?: string | null;
  cita?: string | null;
  citaAutor?: string | null;
  biografiaMd: string;
  aportes: string[];
  obras: string[];
  orden: number;
}
