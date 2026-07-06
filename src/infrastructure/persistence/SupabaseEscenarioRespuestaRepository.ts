import { IEscenarioRespuestaRepository } from '../../domain/interfaces/IEscenarioRespuestaRepository';
import { EscenarioRespuesta } from '../../domain/entities/EscenarioRespuesta';
import { Result } from '../../domain/common/Result';
import { CreateServerSupabaseClient } from '../supabase/SupabaseClient';

interface EscenarioRespuestaRow {
  id: string;
  escenario_id: string;
  escuela_id: string;
  diagnostico_md: string;
  receta_md: string;
  riesgo_md: string;
  frase: string;
}

export class SupabaseEscenarioRespuestaRepository implements IEscenarioRespuestaRepository {
  private readonly table = 'escenario_respuestas';

  private MapToEntity(row: EscenarioRespuestaRow): EscenarioRespuesta {
    return EscenarioRespuesta.Hydrate({
      id: row.id,
      escenarioId: row.escenario_id,
      escuelaId: row.escuela_id,
      diagnosticoMd: row.diagnostico_md,
      recetaMd: row.receta_md,
      riesgoMd: row.riesgo_md,
      frase: row.frase,
    });
  }

  async GetByEscenario(escenarioId: string): Promise<Result<EscenarioRespuesta[]>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').eq('escenario_id', escenarioId);

    if (error) {
      return Result.Failure<EscenarioRespuesta[]>(`Failed to fetch escenario_respuestas: ${error.message}`);
    }

    return Result.Success((data as EscenarioRespuestaRow[]).map((row) => this.MapToEntity(row)));
  }

  async Upsert(respuesta: EscenarioRespuesta): Promise<Result<EscenarioRespuesta>> {
    const client = CreateServerSupabaseClient();
    // `id` se omite del payload a propósito: el conflicto real es la pareja
    // (escenario_id, escuela_id), no `id`. Incluirlo haría que un upsert sin
    // id explícito (creación) rote el id de una fila existente si esa pareja
    // ya estaba registrada.
    const { data, error } = await client
      .from(this.table)
      .upsert(
        {
          escenario_id: respuesta.escenarioId,
          escuela_id: respuesta.escuelaId,
          diagnostico_md: respuesta.diagnosticoMd,
          receta_md: respuesta.recetaMd,
          riesgo_md: respuesta.riesgoMd,
          frase: respuesta.frase,
        },
        { onConflict: 'escenario_id,escuela_id' },
      )
      .select()
      .single();

    if (error) {
      return Result.Failure<EscenarioRespuesta>(`Failed to upsert escenario_respuesta: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as EscenarioRespuestaRow));
  }
}
