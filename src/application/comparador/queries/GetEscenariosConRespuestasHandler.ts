import { IEscenarioRepository } from '../../../domain/interfaces/IEscenarioRepository';
import { IEscuelaRepository } from '../../../domain/interfaces/IEscuelaRepository';
import { IEscenarioRespuestaRepository } from '../../../domain/interfaces/IEscenarioRespuestaRepository';
import { Escenario } from '../../../domain/entities/Escenario';
import { EscenarioRespuesta } from '../../../domain/entities/EscenarioRespuesta';
import { Result } from '../../../domain/common/Result';

export interface EscenarioConRespuestas {
  escenario: Escenario;
  respuestas: EscenarioRespuesta[];
}

export class GetEscenariosConRespuestasHandler {
  constructor(
    private readonly escenarioRepository: IEscenarioRepository,
    private readonly escuelaRepository: IEscuelaRepository,
    private readonly escenarioRespuestaRepository: IEscenarioRespuestaRepository,
  ) {}

  async Handle(): Promise<Result<EscenarioConRespuestas[]>> {
    const escenariosResult = await this.escenarioRepository.GetAll();
    if (escenariosResult.isFailure) {
      return Result.Failure<EscenarioConRespuestas[]>(escenariosResult.error ?? 'Failed to fetch escenarios');
    }

    const escenarios = escenariosResult.value!;
    const respuestasResults = await Promise.all(
      escenarios.map((escenario) => this.escenarioRespuestaRepository.GetByEscenario(escenario.id)),
    );

    const items: EscenarioConRespuestas[] = [];
    for (let i = 0; i < escenarios.length; i++) {
      const respuestasResult = respuestasResults[i];
      if (respuestasResult.isFailure) {
        return Result.Failure<EscenarioConRespuestas[]>(respuestasResult.error ?? 'Failed to fetch respuestas');
      }
      items.push({ escenario: escenarios[i], respuestas: respuestasResult.value! });
    }

    return Result.Success(items);
  }
}
