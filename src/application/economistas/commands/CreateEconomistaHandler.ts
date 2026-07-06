import { Economista } from '../../../domain/entities/Economista';
import { IEconomistaRepository } from '../../../domain/interfaces/IEconomistaRepository';
import { Result } from '../../../domain/common/Result';
import { CreateEconomistaCommand } from './CreateEconomistaCommand';

export class CreateEconomistaHandler {
  constructor(private readonly repository: IEconomistaRepository) {}

  public async Handle(command: CreateEconomistaCommand): Promise<Result<Economista>> {
    const existing = await this.repository.GetBySlug(command.slug);
    if (existing.isSuccess) {
      return Result.Failure(`Ya existe un economista con el slug "${command.slug}"`);
    }

    const economista = Economista.Create({
      slug: command.slug,
      nombre: command.nombre,
      anioNacimiento: command.anioNacimiento,
      anioFallecimiento: command.anioFallecimiento,
      pais: command.pais,
      escuela: command.escuela,
      fotoUrl: command.fotoUrl,
      cita: command.cita,
      citaAutor: command.citaAutor,
      biografiaMd: command.biografiaMd,
      aportes: command.aportes,
      obras: command.obras,
      orden: command.orden ?? 0,
    });

    return this.repository.Create(economista);
  }
}
