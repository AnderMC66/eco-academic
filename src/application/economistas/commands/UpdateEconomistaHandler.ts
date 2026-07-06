import { Economista } from '../../../domain/entities/Economista';
import { IEconomistaRepository } from '../../../domain/interfaces/IEconomistaRepository';
import { Result } from '../../../domain/common/Result';
import { UpdateEconomistaCommand } from './UpdateEconomistaCommand';

export class UpdateEconomistaHandler {
  constructor(private readonly repository: IEconomistaRepository) {}

  public async Handle(command: UpdateEconomistaCommand): Promise<Result<Economista>> {
    const current = await this.repository.GetById(command.id);
    if (current.isFailure) {
      return Result.Failure(`No existe un economista con id "${command.id}"`);
    }

    const economista = Economista.Hydrate(
      command.id,
      {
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
        orden: command.orden,
      },
      current.getOrThrow().createdAt,
      new Date(),
    );

    return this.repository.Update(economista);
  }
}
