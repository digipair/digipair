import { getEnv } from './env.functions';

describe('getEnv', () => {
  const VAR_NAME = 'DIGIPAIR_TEST_GET_ENV';

  afterEach(() => {
    delete process.env[VAR_NAME];
  });

  it('returns the value of a defined environment variable', () => {
    // Given
    process.env[VAR_NAME] = 'value';

    // When / Then
    expect(getEnv(VAR_NAME)).toBe('value');
  });

  it('returns null when the variable is not defined', () => {
    expect(getEnv(VAR_NAME)).toBeNull();
  });

  it('returns the default value when the variable is not defined', () => {
    expect(getEnv(VAR_NAME, 'fallback')).toBe('fallback');
  });

  it('returns an empty value rather than the default value', () => {
    // Given
    process.env[VAR_NAME] = '';

    // When / Then
    expect(getEnv(VAR_NAME, 'fallback')).toBe('');
  });
});
