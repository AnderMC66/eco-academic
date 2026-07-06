import { Entity } from '../common/Entity';

export interface CasoPeruProps {
  slug: string;
  icono: string;
  eyebrow: string;
  titulo: string;
  cuerpoMd: string;
  conceptoAplicado: string;
  pregunta: string;
  orden: number;
}

export class CasoPeru extends Entity {
  private constructor(
    id: string,
    private readonly props: CasoPeruProps,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt, updatedAt);
  }

  public static Create(props: CasoPeruProps): CasoPeru {
    return new CasoPeru(crypto.randomUUID(), props);
  }

  public static Hydrate(
    id: string,
    props: CasoPeruProps,
    createdAt: Date,
    updatedAt: Date,
  ): CasoPeru {
    return new CasoPeru(id, props, createdAt, updatedAt);
  }

  public get slug(): string {
    return this.props.slug;
  }

  public get icono(): string {
    return this.props.icono;
  }

  public get eyebrow(): string {
    return this.props.eyebrow;
  }

  public get titulo(): string {
    return this.props.titulo;
  }

  public get cuerpoMd(): string {
    return this.props.cuerpoMd;
  }

  public get conceptoAplicado(): string {
    return this.props.conceptoAplicado;
  }

  public get pregunta(): string {
    return this.props.pregunta;
  }

  public get orden(): number {
    return this.props.orden;
  }
}
