/**
 * Returns the value of an environment variable of the factory process.
 * Usable in reasonings through FEEL, e.g. `FEEL:getEnv("API_URL")` or `FEEL:getEnv("API_URL", "http://localhost")`.
 * Returns `defaultValue` (or null) when the variable is not defined.
 */
export const getEnv = (name: string, defaultValue: string | null = null): string | null =>
  process.env[name] ?? defaultValue;

export const ENV_FUNCTIONS = { getEnv };
