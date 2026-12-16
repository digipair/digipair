import { refresh } from './skill-web-interact';

describe('skill-web-interact', () => {
  describe('refresh', () => {
    let reload: jest.Mock;

    beforeEach(() => {
      reload = jest.fn();
      (globalThis as any).window = { location: { reload } };
    });

    afterEach(() => {
      delete (globalThis as any).window;
    });

    it('re-renders the page when the page supports targeted refresh', async () => {
      // Given
      const refreshPage = jest.fn().mockResolvedValue(undefined);
      (globalThis as any).window.__digipairRefresh = refreshPage;

      // When
      await refresh({}, [], {});

      // Then
      expect(refreshPage).toHaveBeenCalledTimes(1);
      expect(reload).not.toHaveBeenCalled();
    });

    it('reloads the page when the page does not support targeted refresh', async () => {
      await refresh({}, [], {});

      expect(reload).toHaveBeenCalledTimes(1);
    });

    it('propagates a refresh error', async () => {
      // Given
      (globalThis as any).window.__digipairRefresh = jest.fn().mockRejectedValue(new Error('render failed'));

      // When / Then
      await expect(refresh({}, [], {})).rejects.toThrow('render failed');
      expect(reload).not.toHaveBeenCalled();
    });
  });
});
