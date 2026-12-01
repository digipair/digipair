// The engine (and its ESM-only dependencies) is not used by the tested actions
jest.mock('@digipair/engine', () => ({}));

import { sort } from './skill-basic';

describe('skill-basic', () => {
  describe('sort', () => {
    const FOLDERS = [{ name: 'Zeta' }, { name: 'compta' }, { name: 'Achats' }];

    it('sorts a list of strings without case sensitivity', async () => {
      expect(await sort({ value: ['Zeta', 'compta', 'Achats'] }, [], {})).toEqual([
        'Achats',
        'compta',
        'Zeta',
      ]);
    });

    it('sorts a list of objects on the given path', async () => {
      // When
      const result = await sort({ value: FOLDERS, path: 'name' }, [], {});

      // Then
      expect(result.map((folder: any) => folder.name)).toEqual(['Achats', 'compta', 'Zeta']);
    });

    it('sorts on a nested path', async () => {
      // Given
      const agents = [{ infos: { name: 'b' } }, { infos: { name: 'A' } }];

      // When
      const result = await sort({ value: agents, path: 'infos.name' }, [], {});

      // Then
      expect(result.map((agent: any) => agent.infos.name)).toEqual(['A', 'b']);
    });

    it('sorts in descending order', async () => {
      const result = await sort({ value: FOLDERS, path: 'name', order: 'desc' }, [], {});

      expect(result.map((folder: any) => folder.name)).toEqual(['Zeta', 'compta', 'Achats']);
    });

    it('puts items without value at the end', async () => {
      // Given
      const agents = [{ name: null }, { name: 'b' }, {}, { name: 'a' }];

      // When
      const result = await sort({ value: agents, path: 'name' }, [], {});

      // Then
      expect(result.map((agent: any) => agent.name ?? null)).toEqual(['a', 'b', null, null]);
    });

    it('sorts numbers numerically', async () => {
      expect(await sort({ value: [10, 2, 1] }, [], {})).toEqual([1, 2, 10]);
    });

    it('does not modify the given list', async () => {
      // Given
      const value = ['b', 'a'];

      // When
      await sort({ value }, [], {});

      // Then
      expect(value).toEqual(['b', 'a']);
    });

    it('returns an empty list when the value is missing', async () => {
      expect(await sort({}, [], {})).toEqual([]);
    });
  });
});
