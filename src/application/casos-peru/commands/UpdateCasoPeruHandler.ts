import { CasoPeru } from '../../../domain/entities/CasoPeru';
import { ICasoPeruRepository } from '../../../domain/interfaces/ICasoPeruRepository';
import { Result } from '../../../domain/common/Result';
import { UpdateCasoPeruCommand } from './UpdateCasoPeruCommand';

export class UpdateCasoPeruHandler {
  constructor(private readonly repository: ICasoPeruRepository) {}

  public async Handle(command: UpdateCasoPeruCommand): Promise<Result<CasoPeru>> {
    const current = await this.repository.GetById(command.id);
    if (current.isFailure) {
      return Result.Failure(`No existe un caso con id "${command.id}"`);
    }

    const caso = CasoPeru.Hydrate(
      command.id,
      {
        slug: command.slug,
        icono: command.icono,
        eyebrow: command.eyebrow,
        titulo: command.titulo,
        cuerpoMd: command.cuerpoMd,
        conceptoAplicado: command.conceptoAplicado,
        pregunta: command.pregunta,
        orden: command.orden,
      },
      current.getOrThrow().createdAt,
      new Date(),
    );

    return this.repository.Update(caso);
  }
}
