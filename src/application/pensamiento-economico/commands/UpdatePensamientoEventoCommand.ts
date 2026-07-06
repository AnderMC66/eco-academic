import { Result } from '../../../domain/common/Result';
import { PensamientoEvento, type FiguraPensamiento } from '../../../domain/entities/PensamientoEvento';
import type { IPensamientoEventoRepository } from '../../../domain/interfaces/IPensamientoEventoRepository';
import type { Escuela } from '../../../domain/enums/Escuela';

export interface UpdatePensamientoEventoCommand {
  id: string;
  escuela: Escuela;
  periodo: string;
  titulo: string;
  cuerpoMd: string;
  cita?: string | null;
  figuras: FiguraPensamiento[];
  orden: number;
}

export class UpdatePensamientoEventoHandler {
  constructor(private readonly repo: IPensamientoEventoRepository) {}

  public async Handle(command: UpdatePensamientoEventoCommand): Promise<Result<PensamientoEvento>> {
    const existing = await this.repo.GetById(command.id);
    if (existing.isFailure) return Result.Failure(existing.error!);

    const evento = PensamientoEvento.Hydrate(
      command.id,
      {
        escuela: command.escuela,
        periodo: command.periodo,
        titulo: command.titulo,
        cuerpoMd: command.cuerpoMd,
        cita: command.cita,
        figuras: command.figuras,
        orden: command.orden,
      },
      existing.value!.createdAt,
      new Date(),
    );

    return this.repo.Update(evento);
  }
}
