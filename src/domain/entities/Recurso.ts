import { Entity } from '../common/Entity';

export class Recurso extends Entity<string> {
  private constructor(
    id: string,
    private readonly _categoriaId: string,
    private readonly _titulo: string,
    private readonly _tag: string,
    private readonly _descripcion: string,
    private readonly _highlightLabel: string | null,
    private readonly _highlightValue: string | null,
    private readonly _urlExterna: string,
    private readonly _icono: string,
    private readonly _orden: number,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt, updatedAt);
  }

  public get categoriaId(): string {
    return this._categoriaId;
  }

  public get titulo(): string {
    return this._titulo;
  }

  public get tag(): string {
    return this._tag;
  }

  public get descripcion(): string {
    return this._descripcion;
  }

  public get highlightLabel(): string | null {
    return this._highlightLabel;
  }

  public get highlightValue(): string | null {
    return this._highlightValue;
  }

  public get urlExterna(): string {
    return this._urlExterna;
  }

  public get icono(): string {
    return this._icono;
  }

  public get orden(): number {
    return this._orden;
  }

  public static Create(props: {
    categoriaId: string;
    titulo: string;
    tag: string;
    descripcion: string;
    highlightLabel?: string | null;
    highlightValue?: string | null;
    urlExterna: string;
    icono: string;
    orden?: number;
  }): Recurso {
    return new Recurso(
      crypto.randomUUID(),
      props.categoriaId,
      props.titulo,
      props.tag,
      props.descripcion,
      props.highlightLabel ?? null,
      props.highlightValue ?? null,
      props.urlExterna,
      props.icono,
      props.orden ?? 0,
    );
  }

  public static Hydrate(props: {
    id: string;
    categoriaId: string;
    titulo: string;
    tag: string;
    descripcion: string;
    highlightLabel: string | null;
    highlightValue: string | null;
    urlExterna: string;
    icono: string;
    orden: number;
    createdAt?: Date;
    updatedAt?: Date;
  }): Recurso {
    return new Recurso(
      props.id,
      props.categoriaId,
      props.titulo,
      props.tag,
      props.descripcion,
      props.highlightLabel,
      props.highlightValue,
      props.urlExterna,
      props.icono,
      props.orden,
      props.createdAt,
      props.updatedAt,
    );
  }
}
