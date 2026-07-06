import { Result } from '../../../domain/common/Result';
import { PensamientoEvento, type FiguraPensamiento } from '../../../domain/entities/PensamientoEvento';
import type { IPensamientoEventoRepository } from '../../../domain/interfaces/IPensamientoEventoRepository';
import type { Escuela } from '../../../domain/enums/Escuela';

export interface CreatePensamientoEventoCommand {
  escuela: Escuela;
  periodo: string;
  titulo: string;
  cuerpoMd: string;
  cita?: string | null;
  figuras: FiguraPensamiento[];
  orden: number;
}

export class CreatePensamientoEventoHandler {
  constructor(private readonly repo: IPensamientoEventoRepository) {}

  public async Handle(command: CreatePensamientoEventoCommand): Promise<Result<PensamientoEvento>> {
    const evento = PensamientoEvento.Create({
      escuela: command.escuela,
      periodo: command.periodo,
      titulo: command.titulo,
      cuerpoMd: command.cuerpoMd,
      cita: command.cita,
      figuras: command.figuras,
      orden: command.orden,
    });

    return this.repo.Create(evento);
  }
}
