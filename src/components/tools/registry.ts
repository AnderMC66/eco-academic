import type { ComponentType } from 'react';
import { CalculadoraPIB } from './CalculadoraPIB';
import { QuizMacro } from './QuizMacro';
import { SimuladorHipotesis } from './SimuladorHipotesisLazy';

/**
 * Mapea `tema.herramientaRef` (guardado en Supabase) al componente de
 * herramienta interactiva que se embebe dentro de `materias/[slug]`.
 */
export const HERRAMIENTAS_REGISTRY: Record<string, ComponentType> = {
  'calculadora-pib': CalculadoraPIB,
  'quiz-macro': QuizMacro,
  'simulador-hipotesis': SimuladorHipotesis,
};
