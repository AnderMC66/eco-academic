import { IRecursoRepository } from '../../domain/interfaces/IRecursoRepository';
import { Recurso } from '../../domain/entities/Recurso';
import { Result } from '../../domain/common/Result';
import { CreateServerSupabaseClient } from '../supabase/SupabaseClient';

interface RecursoRow {
  id: string;
  categoria_id: string;
  titulo: string;
  tag: string;
  descripcion: string;
  highlight_label: string | null;
  highlight_value: string | null;
  url_externa: string;
  icono: string;
  orden: number;
  created_at: string;
  updated_at: string;
}

export class SupabaseRecursoRepository implements IRecursoRepository {
  private readonly table = 'recursos';

  private MapToEntity(row: RecursoRow): Recurso {
    return Recurso.Hydrate({
      id: row.id,
      categoriaId: row.categoria_id,
      titulo: row.titulo,
      tag: row.tag,
      descripcion: row.descripcion,
      highlightLabel: row.highlight_label,
      highlightValue: row.highlight_value,
      urlExterna: row.url_externa,
      icono: row.icono,
      orden: row.orden,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    });
  }

  async GetAll(): Promise<Result<Recurso[]>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').order('orden', { ascending: true });

    if (error) {
      return Result.Failure<Recurso[]>(`Failed to fetch recursos: ${error.message}`);
    }

    return Result.Success((data as RecursoRow[]).map((row) => this.MapToEntity(row)));
  }

  async GetById(id: string): Promise<Result<Recurso>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').eq('id', id).single();

    if (error || !data) {
      return Result.Failure<Recurso>(`Recurso not found: ${error?.message ?? 'unknown error'}`);
    }

    return Result.Success(this.MapToEntity(data as RecursoRow));
  }

  async Create(recurso: Recurso): Promise<Result<Recurso>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .insert({
        id: recurso.id,
        categoria_id: recurso.categoriaId,
        titulo: recurso.titulo,
        tag: recurso.tag,
        descripcion: recurso.descripcion,
        highlight_label: recurso.highlightLabel,
        highlight_value: recurso.highlightValue,
        url_externa: recurso.urlExterna,
        icono: recurso.icono,
        orden: recurso.orden,
      })
      .select()
      .single();

    if (error) {
      return Result.Failure<Recurso>(`Failed to create recurso: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as RecursoRow));
  }

  async Update(recurso: Recurso): Promise<Result<Recurso>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .update({
        categoria_id: recurso.categoriaId,
        titulo: recurso.titulo,
        tag: recurso.tag,
        descripcion: recurso.descripcion,
        highlight_label: recurso.highlightLabel,
        highlight_value: recurso.highlightValue,
        url_externa: recurso.urlExterna,
        icono: recurso.icono,
        orden: recurso.orden,
      })
      .eq('id', recurso.id)
      .select()
      .single();

    if (error) {
      return Result.Failure<Recurso>(`Failed to update recurso: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as RecursoRow));
  }

  async Delete(id: string): Promise<Result<void>> {
    const client = CreateServerSupabaseClient();
    const { error } = await client.from(this.table).delete().eq('id', id);

    if (error) {
      return Result.Failure<void>(`Failed to delete recurso: ${error.message}`);
    }

    return Result.Success(undefined);
  }
}
