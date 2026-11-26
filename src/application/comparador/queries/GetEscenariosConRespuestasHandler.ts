import { IEscenarioRepository } from '../../../domain/interfaces/IEscenarioRepository';
import { IEscenarioRespuestaRepository } from '../../../domain/interfaces/IEscenarioRespuestaRepository';
import { Escenario } from '../../../domain/entities/Escenario';
import { EscenarioRespuesta } from '../../../domain/entities/EscenarioRespuesta';
import { Result } from '../../../domain/common/Result';

export interface EscenarioConRespuestas {
  escenario: Escenario;
  respuestas: EscenarioRespuesta[];
}

export class GetEscenariosConRespuestasHandler {
  // `escuelaRepository` estaba en la firma pero Handle() nunca lo usaba: las
  // escuelas se leen aparte con GetEscuelasHandler.
  constructor(
    private readonly escenarioRepository: IEscenarioRepository,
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
