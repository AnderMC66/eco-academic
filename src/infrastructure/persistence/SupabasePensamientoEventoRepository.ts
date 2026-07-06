import { Result } from '../../domain/common/Result';
import { PensamientoEvento, type FiguraPensamiento } from '../../domain/entities/PensamientoEvento';
import type {
  IPensamientoEventoRepository,
  GetPensamientoEventosFiltro,
} from '../../domain/interfaces/IPensamientoEventoRepository';
import type { Escuela } from '../../domain/enums/Escuela';
import { CreateServerSupabaseClient } from '../supabase/SupabaseClient';

interface PensamientoEventoRow {
  id: string;
  escuela: Escuela;
  periodo: string;
  titulo: string;
  cuerpo_md: string;
  cita: string | null;
  figuras: FiguraPensamiento[];
  orden: number;
  created_at: string;
  updated_at: string;
}

export class SupabasePensamientoEventoRepository implements IPensamientoEventoRepository {
  private MapToEntity(row: PensamientoEventoRow): PensamientoEvento {
    return PensamientoEvento.Hydrate(
      row.id,
      {
        escuela: row.escuela,
        periodo: row.periodo,
        titulo: row.titulo,
        cuerpoMd: row.cuerpo_md,
        cita: row.cita,
        figuras: row.figuras,
        orden: row.orden,
      },
      new Date(row.created_at),
      new Date(row.updated_at),
    );
  }

  public async GetAll(filtro?: GetPensamientoEventosFiltro): Promise<Result<PensamientoEvento[]>> {
    const supabase = CreateServerSupabaseClient();
    let builder = supabase.from('pensamiento_eventos').select('*').order('orden', { ascending: true });

    if (filtro?.escuela) {
      builder = builder.eq('escuela', filtro.escuela);
    }

    const { data, error } = await builder;
    if (error) return Result.Failure(error.message);

    return Result.Success((data as PensamientoEventoRow[]).map((row) => this.MapToEntity(row)));
  }

  public async GetById(id: string): Promise<Result<PensamientoEvento>> {
    const supabase = CreateServerSupabaseClient();
    const { data, error } = await supabase.from('pensamiento_eventos').select('*').eq('id', id).single();

    if (error || !data) return Result.Failure(error?.message ?? 'Evento no encontrado');
    return Result.Success(this.MapToEntity(data as PensamientoEventoRow));
  }

  public async Create(evento: PensamientoEvento): Promise<Result<PensamientoEvento>> {
    const supabase = CreateServerSupabaseClient();
    const { data, error } = await supabase
      .from('pensamiento_eventos')
      .insert({
        id: evento.id,
        escuela: evento.escuela,
        periodo: evento.periodo,
        titulo: evento.titulo,
        cuerpo_md: evento.cuerpoMd,
        cita: evento.cita,
        figuras: evento.figuras,
        orden: evento.orden,
      })
      .select('*')
      .single();

    if (error || !data) return Result.Failure(error?.message ?? 'No se pudo crear el evento');
    return Result.Success(this.MapToEntity(data as PensamientoEventoRow));
  }

  public async Update(evento: PensamientoEvento): Promise<Result<PensamientoEvento>> {
    const supabase = CreateServerSupabaseClient();
    const { data, error } = await supabase
      .from('pensamiento_eventos')
      .update({
        escuela: evento.escuela,
        periodo: evento.periodo,
        titulo: evento.titulo,
        cuerpo_md: evento.cuerpoMd,
        cita: evento.cita,
        figuras: evento.figuras,
        orden: evento.orden,
      })
      .eq('id', evento.id)
      .select('*')
      .single();

    if (error || !data) return Result.Failure(error?.message ?? 'No se pudo actualizar el evento');
    return Result.Success(this.MapToEntity(data as PensamientoEventoRow));
  }

  public async Delete(id: string): Promise<Result<void>> {
    const supabase = CreateServerSupabaseClient();
    const { error } = await supabase.from('pensamiento_eventos').delete().eq('id', id);

    if (error) return Result.Failure(error.message);
    return Result.Success(undefined);
  }
}
