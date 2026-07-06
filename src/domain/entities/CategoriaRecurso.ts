import { Entity } from '../common/Entity';

export class CategoriaRecurso extends Entity<string> {
  private constructor(
    id: string,
    private readonly _slug: string,
    private readonly _nombre: string,
    private readonly _icono: string,
    private readonly _orden: number,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt, updatedAt);
  }

  public get slug(): string {
    return this._slug;
  }

  public get nombre(): string {
    return this._nombre;
  }

  public get icono(): string {
    return this._icono;
  }

  public get orden(): number {
    return this._orden;
  }

  public static Create(props: { slug: string; nombre: string; icono: string; orden?: number }): CategoriaRecurso {
    return new CategoriaRecurso(crypto.randomUUID(), props.slug, props.nombre, props.icono, props.orden ?? 0);
  }

  public static Hydrate(props: {
    id: string;
    slug: string;
    nombre: string;
    icono: string;
    orden: number;
  }): CategoriaRecurso {
    return new CategoriaRecurso(props.id, props.slug, props.nombre, props.icono, props.orden);
  }
}
