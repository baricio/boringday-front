const SCENARIOS = [
  'localizando',
  'sem-permissao',
  'carregando',
  'regiao',
  'poucos',
  'vazio',
  'erro',
  'sem-dados',
] as const

/**
 * Development only: `?estado=vazio` and the others above open a state for review, without asking for
 * the location. Always `null` in the production bundle.
 */
export const devScenario = import.meta.env.DEV
  ? (SCENARIOS.find((name) => name === new URLSearchParams(globalThis.location?.search).get('estado')) ?? null)
  : null
