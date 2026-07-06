import { IEscenarioRepository } from '../../domain/interfaces/IEscenarioRepository';
import { Escenario } from '../../domain/entities/Escenario';
import { Result } from '../../domain/common/Result';
import { CreateServerSupabaseClient } from '../supabase/SupabaseClient';

interface EscenarioRow {
  id: string;
  slug: string;
  titulo: string;
  descripcion: string;
  orden: number;
}

export class SupabaseEscenarioRepository implements IEscenarioRepository {
  private readonly table = 'escenarios';

  private MapToEntity(row: EscenarioRow): Escenario {
    return Escenario.Hydrate({
      id: row.id,
      slug: row.slug,
      titulo: row.titulo,
      descripcion: row.descripcion,
      orden: row.orden,
    });
  }

  async GetAll(): Promise<Result<Escenario[]>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').order('orden', { ascending: true });

    if (error) {
      return Result.Failure<Escenario[]>(`Failed to fetch escenarios: ${error.message}`);
    }

    return Result.Success((data as EscenarioRow[]).map((row) => this.MapToEntity(row)));
  }

  async GetById(id: string): Promise<Result<Escenario>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').eq('id', id).single();

    if (error || !data) {
      return Result.Failure<Escenario>(`Escenario not found: ${error?.message ?? 'unknown error'}`);
    }

    return Result.Success(this.MapToEntity(data as EscenarioRow));
  }

  async Create(escenario: Escenario): Promise<Result<Escenario>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .insert({
        id: escenario.id,
        slug: escenario.slug,
        titulo: escenario.titulo,
        descripcion: escenario.descripcion,
        orden: escenario.orden,
      })
      .select()
      .single();

    if (error) {
      return Result.Failure<Escenario>(`Failed to create escenario: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as EscenarioRow));
  }

  async Update(escenario: Escenario): Promise<Result<Escenario>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .update({
        slug: escenario.slug,
        titulo: escenario.titulo,
        descripcion: escenario.descripcion,
        orden: escenario.orden,
      })
      .eq('id', escenario.id)
      .select()
      .single();

    if (error) {
      return Result.Failure<Escenario>(`Failed to update escenario: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as EscenarioRow));
  }

  async Delete(id: string): Promise<Result<void>> {
    const client = CreateServerSupabaseClient();
    const { error } = await client.from(this.table).delete().eq('id', id);

    if (error) {
      return Result.Failure<void>(`Failed to delete escenario: ${error.message}`);
    }

    return Result.Success(undefined);
  }
}
