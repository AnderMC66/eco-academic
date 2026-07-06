import { CasoPeru } from '../../../domain/entities/CasoPeru';
import { ICasoPeruRepository } from '../../../domain/interfaces/ICasoPeruRepository';
import { Result } from '../../../domain/common/Result';
import { CreateCasoPeruCommand } from './CreateCasoPeruCommand';

export class CreateCasoPeruHandler {
  constructor(private readonly repository: ICasoPeruRepository) {}

  public async Handle(command: CreateCasoPeruCommand): Promise<Result<CasoPeru>> {
    const existing = await this.repository.GetBySlug(command.slug);
    if (existing.isSuccess) {
      return Result.Failure(`Ya existe un caso con el slug "${command.slug}"`);
    }

    const caso = CasoPeru.Create({
      slug: command.slug,
      icono: command.icono,
      eyebrow: command.eyebrow,
      titulo: command.titulo,
      cuerpoMd: command.cuerpoMd,
      conceptoAplicado: command.conceptoAplicado,
      pregunta: command.pregunta,
      orden: command.orden ?? 0,
    });

    return this.repository.Create(caso);
  }
}
