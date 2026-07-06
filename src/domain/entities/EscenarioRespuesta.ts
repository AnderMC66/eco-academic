import { Entity } from '../common/Entity';

export class EscenarioRespuesta extends Entity<string> {
  public readonly escenarioId: string;
  public readonly escuelaId: string;
  public readonly diagnosticoMd: string;
  public readonly recetaMd: string;
  public readonly riesgoMd: string;
  public readonly frase: string;

  private constructor(
    id: string,
    escenarioId: string,
    escuelaId: string,
    diagnosticoMd: string,
    recetaMd: string,
    riesgoMd: string,
    frase: string,
  ) {
    super(id);
    this.escenarioId = escenarioId;
    this.escuelaId = escuelaId;
    this.diagnosticoMd = diagnosticoMd;
    this.recetaMd = recetaMd;
    this.riesgoMd = riesgoMd;
    this.frase = frase;
  }

  public static Create(props: {
    escenarioId: string;
    escuelaId: string;
    diagnosticoMd: string;
    recetaMd: string;
    riesgoMd: string;
    frase: string;
  }): EscenarioRespuesta {
    return new EscenarioRespuesta(
      crypto.randomUUID(),
      props.escenarioId,
      props.escuelaId,
      props.diagnosticoMd,
      props.recetaMd,
      props.riesgoMd,
      props.frase,
    );
  }

  public static Hydrate(props: {
    id: string;
    escenarioId: string;
    escuelaId: string;
    diagnosticoMd: string;
    recetaMd: string;
    riesgoMd: string;
    frase: string;
  }): EscenarioRespuesta {
    return new EscenarioRespuesta(
      props.id,
      props.escenarioId,
      props.escuelaId,
      props.diagnosticoMd,
      props.recetaMd,
      props.riesgoMd,
      props.frase,
    );
  }
}
