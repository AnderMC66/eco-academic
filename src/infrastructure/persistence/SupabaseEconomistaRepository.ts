import { IEconomistaRepository } from '../../domain/interfaces/IEconomistaRepository';
import { Economista } from '../../domain/entities/Economista';
import { Escuela } from '../../domain/enums/Escuela';
import { Result } from '../../domain/common/Result';
import { CreateServerSupabaseClient } from '../supabase/SupabaseClient';

interface EconomistaRow {
  id: string;
  slug: string;
  nombre: string;
  anio_nacimiento: number | null;
  anio_fallecimiento: number | null;
  pais: string | null;
  escuela: string;
  foto_url: string | null;
  cita: string | null;
  cita_autor: string | null;
  biografia_md: string;
  aportes: string[];
  obras: string[];
  orden: number;
  created_at: string;
  updated_at: string;
}

export class SupabaseEconomistaRepository implements IEconomistaRepository {
  private readonly table = 'economistas';

  private MapToEntity(row: EconomistaRow): Economista {
    return Economista.Hydrate(
      row.id,
      {
        slug: row.slug,
        nombre: row.nombre,
        anioNacimiento: row.anio_nacimiento,
        anioFallecimiento: row.anio_fallecimiento,
        pais: row.pais,
        escuela: row.escuela as Escuela,
        fotoUrl: row.foto_url,
        cita: row.cita,
        citaAutor: row.cita_autor,
        biografiaMd: row.biografia_md,
        aportes: row.aportes,
        obras: row.obras,
        orden: row.orden,
      },
      new Date(row.created_at),
      new Date(row.updated_at),
    );
  }

  async GetAll(): Promise<Result<Economista[]>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').order('orden', { ascending: true });

    if (error) {
      return Result.Failure<Economista[]>(`Failed to fetch economistas: ${error.message}`);
    }

    return Result.Success((data as EconomistaRow[]).map((row) => this.MapToEntity(row)));
  }

  async GetBySlug(slug: string): Promise<Result<Economista>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').eq('slug', slug).single();

    if (error || !data) {
      return Result.Failure<Economista>(`Economista '${slug}' not found: ${error?.message ?? 'unknown error'}`);
    }

    return Result.Success(this.MapToEntity(data as EconomistaRow));
  }

  async GetById(id: string): Promise<Result<Economista>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').eq('id', id).single();

    if (error || !data) {
      return Result.Failure<Economista>(`Economista not found: ${error?.message ?? 'unknown error'}`);
    }

    return Result.Success(this.MapToEntity(data as EconomistaRow));
  }

  async Create(economista: Economista): Promise<Result<Economista>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .insert({
        id: economista.id,
        slug: economista.slug,
        nombre: economista.nombre,
        anio_nacimiento: economista.anioNacimiento ?? null,
        anio_fallecimiento: economista.anioFallecimiento ?? null,
        pais: economista.pais ?? null,
        escuela: economista.escuela,
        foto_url: economista.fotoUrl ?? null,
        cita: economista.cita ?? null,
        cita_autor: economista.citaAutor ?? null,
        biografia_md: economista.biografiaMd,
        aportes: economista.aportes,
        obras: economista.obras,
        orden: economista.orden,
      })
      .select()
      .single();

    if (error) {
      return Result.Failure<Economista>(`Failed to create economista: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as EconomistaRow));
  }

  async Update(economista: Economista): Promise<Result<Economista>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .update({
        slug: economista.slug,
        nombre: economista.nombre,
        anio_nacimiento: economista.anioNacimiento ?? null,
        anio_fallecimiento: economista.anioFallecimiento ?? null,
        pais: economista.pais ?? null,
        escuela: economista.escuela,
        foto_url: economista.fotoUrl ?? null,
        cita: economista.cita ?? null,
        cita_autor: economista.citaAutor ?? null,
        biografia_md: economista.biografiaMd,
        aportes: economista.aportes,
        obras: economista.obras,
        orden: economista.orden,
      })
      .eq('id', economista.id)
      .select()
      .single();

    if (error) {
      return Result.Failure<Economista>(`Failed to update economista: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as EconomistaRow));
  }

  async Delete(id: string): Promise<Result<void>> {
    const client = CreateServerSupabaseClient();
    const { error } = await client.from(this.table).delete().eq('id', id);

    if (error) {
      return Result.Failure<void>(`Failed to delete economista: ${error.message}`);
    }

    return Result.Success(undefined);
  }
}
