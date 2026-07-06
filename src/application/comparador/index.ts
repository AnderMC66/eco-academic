export type { CreateEscuelaCommand } from './commands/CreateEscuelaCommand';
export { CreateEscuelaHandler } from './commands/CreateEscuelaHandler';
export type { UpdateEscuelaCommand } from './commands/UpdateEscuelaCommand';
export { UpdateEscuelaHandler } from './commands/UpdateEscuelaHandler';
export type { DeleteEscuelaCommand } from './commands/DeleteEscuelaCommand';
export { DeleteEscuelaHandler } from './commands/DeleteEscuelaHandler';

export type { CreateEscenarioCommand } from './commands/CreateEscenarioCommand';
export { CreateEscenarioHandler } from './commands/CreateEscenarioHandler';
export type { UpdateEscenarioCommand } from './commands/UpdateEscenarioCommand';
export { UpdateEscenarioHandler } from './commands/UpdateEscenarioHandler';
export type { DeleteEscenarioCommand } from './commands/DeleteEscenarioCommand';
export { DeleteEscenarioHandler } from './commands/DeleteEscenarioHandler';

export type { UpsertEscenarioRespuestaCommand } from './commands/UpsertEscenarioRespuestaCommand';
export { UpsertEscenarioRespuestaHandler } from './commands/UpsertEscenarioRespuestaHandler';

export { GetEscuelasHandler } from './queries/GetEscuelasHandler';
export type { GetEscuelaByIdQuery } from './queries/GetEscuelaByIdQuery';
export { GetEscuelaByIdHandler } from './queries/GetEscuelaByIdHandler';

export type { GetEscenarioByIdQuery } from './queries/GetEscenarioByIdQuery';
export { GetEscenarioByIdHandler } from './queries/GetEscenarioByIdHandler';

export { GetEscenariosConRespuestasHandler } from './queries/GetEscenariosConRespuestasHandler';
export type { EscenarioConRespuestas } from './queries/GetEscenariosConRespuestasHandler';
