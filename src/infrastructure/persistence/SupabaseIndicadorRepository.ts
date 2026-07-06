import { Result } from '../../domain/common/Result';
import { Indicador, type Direccion, type FuenteIndicador } from '../../domain/entities/Indicador';
import type { IIndicadorRepository, GetIndicadoresFiltro } from '../../domain/interfaces/IIndicadorRepository';
import { CreateServerSupabaseClient } from '../supabase/SupabaseClient';

interface IndicadorRow {
  id: string;
  simbolo: string;
  etiqueta: string;
  valor: string;
  cambio: string;
  direccion: Direccion;
  fuente: FuenteIndicador;
  visible_en_ticker: boolean;
  visible_en_dashboard: boolean;
  orden: number;
  updated_at: string;
}

export class SupabaseIndicadorRepository implements IIndicadorRepository {
  private MapToEntity(row: IndicadorRow): Indicador {
    return Indicador.Hydrate(
      row.id,
      {
        simbolo: row.simbolo,
        etiqueta: row.etiqueta,
        valor: row.valor,
        cambio: row.cambio,
        direccion: row.direccion,
        fuente: row.fuente,
        visibleEnTicker: row.visible_en_ticker,
        visibleEnDashboard: row.visible_en_dashboard,
        orden: row.orden,
      },
      new Date(row.updated_at),
    );
  }

  public async GetAll(filtro?: GetIndicadoresFiltro): Promise<Result<Indicador[]>> {
    const supabase = CreateServerSupabaseClient();
    let builder = supabase.from('indicadores').select('*').order('orden', { ascending: true });

    if (filtro?.soloTicker) {
      builder = builder.eq('visible_en_ticker', true);
    }
    if (filtro?.soloDashboard) {
      builder = builder.eq('visible_en_dashboard', true);
    }

    const { data, error } = await builder;
    if (error) return Result.Failure(error.message);

    return Result.Success((data as IndicadorRow[]).map((row) => this.MapToEntity(row)));
  }

  public async GetBySimbolo(simbolo: string): Promise<Result<Indicador>> {
    const supabase = CreateServerSupabaseClient();
    const { data, error } = await supabase.from('indicadores').select('*').eq('simbolo', simbolo).single();

    if (error || !data) return Result.Failure(error?.message ?? 'Indicador no encontrado');
    return Result.Success(this.MapToEntity(data as IndicadorRow));
  }

  public async Upsert(indicador: Indicador): Promise<Result<Indicador>> {
    const supabase = CreateServerSupabaseClient();
    const { data, error } = await supabase
      .from('indicadores')
      .upsert(
        {
          id: indicador.id,
          simbolo: indicador.simbolo,
          etiqueta: indicador.etiqueta,
          valor: indicador.valor,
          cambio: indicador.cambio,
          direccion: indicador.direccion,
          fuente: indicador.fuente,
          visible_en_ticker: indicador.visibleEnTicker,
          visible_en_dashboard: indicador.visibleEnDashboard,
          orden: indicador.orden,
        },
        { onConflict: 'simbolo' },
      )
      .select('*')
      .single();

    if (error || !data) return Result.Failure(error?.message ?? 'No se pudo guardar el indicador');
    return Result.Success(this.MapToEntity(data as IndicadorRow));
  }

  public async Delete(id: string): Promise<Result<void>> {
    const supabase = CreateServerSupabaseClient();
    const { error } = await supabase.from('indicadores').delete().eq('id', id);

    if (error) return Result.Failure(error.message);
    return Result.Success(undefined);
  }
}
