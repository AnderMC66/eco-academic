import { ICategoriaRecursoRepository } from '../../../domain/interfaces/ICategoriaRecursoRepository';
import { IRecursoRepository } from '../../../domain/interfaces/IRecursoRepository';
import { Result } from '../../../domain/common/Result';
import { RecursosPorCategoria } from './GetRecursosQuery';

export class GetRecursosHandler {
  constructor(
    private readonly categoriaRecursoRepository: ICategoriaRecursoRepository,
    private readonly recursoRepository: IRecursoRepository,
  ) {}

  async Handle(): Promise<Result<RecursosPorCategoria[]>> {
    const categoriasResult = await this.categoriaRecursoRepository.GetAll();
    if (categoriasResult.isFailure) return Result.Failure(categoriasResult.error!);

    const recursosResult = await this.recursoRepository.GetAll();
    if (recursosResult.isFailure) return Result.Failure(recursosResult.error!);

    const categoriasOrdenadas = [...categoriasResult.value!].sort((a, b) => a.orden - b.orden);
    const recursosOrdenados = [...recursosResult.value!].sort((a, b) => a.orden - b.orden);

    const agrupado: RecursosPorCategoria[] = categoriasOrdenadas.map((categoria) => ({
      categoria,
      recursos: recursosOrdenados.filter((recurso) => recurso.categoriaId === categoria.id),
    }));

    return Result.Success(agrupado);
  }
}
