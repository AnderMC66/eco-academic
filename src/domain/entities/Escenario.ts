import { Entity } from '../common/Entity';

export class Escenario extends Entity<string> {
  public readonly slug: string;
  public readonly titulo: string;
  public readonly descripcion: string;
  public readonly orden: number;

  private constructor(id: string, slug: string, titulo: string, descripcion: string, orden: number) {
    super(id);
    this.slug = slug;
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.orden = orden;
  }

  public static Create(props: { slug: string; titulo: string; descripcion: string; orden?: number }): Escenario {
    return new Escenario(crypto.randomUUID(), props.slug, props.titulo, props.descripcion, props.orden ?? 0);
  }

  public static Hydrate(props: {
    id: string;
    slug: string;
    titulo: string;
    descripcion: string;
    orden: number;
  }): Escenario {
    return new Escenario(props.id, props.slug, props.titulo, props.descripcion, props.orden);
  }
}
