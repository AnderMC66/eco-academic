import { Entity } from '../common/Entity';

export class Escuela extends Entity<string> {
  public readonly slug: string;
  public readonly nombre: string;
  public readonly figuras: string;
  public readonly color: string;
  public readonly orden: number;

  private constructor(
    id: string,
    slug: string,
    nombre: string,
    figuras: string,
    color: string,
    orden: number,
  ) {
    super(id);
    this.slug = slug;
    this.nombre = nombre;
    this.figuras = figuras;
    this.color = color;
    this.orden = orden;
  }

  public static Create(props: {
    slug: string;
    nombre: string;
    figuras: string;
    color: string;
    orden?: number;
  }): Escuela {
    return new Escuela(
      crypto.randomUUID(),
      props.slug,
      props.nombre,
      props.figuras,
      props.color,
      props.orden ?? 0,
    );
  }

  public static Hydrate(props: {
    id: string;
    slug: string;
    nombre: string;
    figuras: string;
    color: string;
    orden: number;
  }): Escuela {
    return new Escuela(props.id, props.slug, props.nombre, props.figuras, props.color, props.orden);
  }
}
