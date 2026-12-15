// ESM-only dependencies of the engine, not needed by these FEEL expressions
jest.mock('cel-js', () => ({}));
jest.mock('case-anything', () => ({}));

import { applyTemplate, config } from '@digipair/engine';
import { ENV_FUNCTIONS } from './env.functions';

describe('getEnv in FEEL expressions', () => {
  const VAR_NAME = 'DIGIPAIR_TEST_GET_ENV_FEEL';

  beforeAll(() => {
    config.set('DIGIPAIR_FUNCTIONS', ENV_FUNCTIONS);
  });

  afterEach(() => {
    delete process.env[VAR_NAME];
  });

  it('resolves an environment variable', () => {
    // Given
    process.env[VAR_NAME] = 'https://api.example.com';

    // When
    const result = applyTemplate(`FEEL:getEnv("${VAR_NAME}") + "/v1"`, {});

    // Then
    expect(result).toBe('https://api.example.com/v1');
  });

  it('falls back to the default value', () => {
    expect(applyTemplate(`FEEL:getEnv("${VAR_NAME}", "default")`, {})).toBe('default');
  });

  it('keeps the built-in functions available', () => {
    expect(applyTemplate('FEEL:JSONparse("{\\"a\\": 1}").a', {})).toBe(1);
  });
});
