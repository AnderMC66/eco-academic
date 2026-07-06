import { IEscenarioRepository } from '../../../domain/interfaces/IEscenarioRepository';
import { Escenario } from '../../../domain/entities/Escenario';
import { Result } from '../../../domain/common/Result';
import { GetEscenarioByIdQuery } from './GetEscenarioByIdQuery';

export class GetEscenarioByIdHandler {
  constructor(private readonly escenarioRepository: IEscenarioRepository) {}

  async Handle(query: GetEscenarioByIdQuery): Promise<Result<Escenario>> {
    return this.escenarioRepository.GetById(query.id);
  }
}
