import { IEscenarioRespuestaRepository } from '../../../domain/interfaces/IEscenarioRespuestaRepository';
import { EscenarioRespuesta } from '../../../domain/entities/EscenarioRespuesta';
import { Result } from '../../../domain/common/Result';
import { UpsertEscenarioRespuestaCommand } from './UpsertEscenarioRespuestaCommand';

export class UpsertEscenarioRespuestaHandler {
  constructor(private readonly escenarioRespuestaRepository: IEscenarioRespuestaRepository) {}

  async Handle(command: UpsertEscenarioRespuestaCommand): Promise<Result<EscenarioRespuesta>> {
    const respuesta = command.id
      ? EscenarioRespuesta.Hydrate({
          id: command.id,
          escenarioId: command.escenarioId,
          escuelaId: command.escuelaId,
          diagnosticoMd: command.diagnosticoMd,
          recetaMd: command.recetaMd,
          riesgoMd: command.riesgoMd,
          frase: command.frase,
        })
      : EscenarioRespuesta.Create(command);

    return this.escenarioRespuestaRepository.Upsert(respuesta);
  }
}
