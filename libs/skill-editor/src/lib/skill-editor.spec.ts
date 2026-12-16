// The engine (and its ESM-only dependencies) is not used by the tested actions
jest.mock('@digipair/engine', () => ({}));

import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { digipairsSummary } from './skill-editor';

describe('skill-editor digipairsSummary', () => {
  let path: string;

  const addDigipair = (id: string, config: any) => {
    mkdirSync(join(path, id));
    writeFileSync(join(path, id, 'config.json'), JSON.stringify(config));
  };

  beforeEach(() => {
    path = mkdtempSync(join(tmpdir(), 'digipairs-'));
    addDigipair('worker-b', {
      name: 'Worker B',
      description: 'B',
      digipair: 'worker-b',
      metadata: { remote: true },
      variables: { A: 1 },
      privates: { SECRET: 'xxx' },
    });
    addDigipair('worker-a', { name: 'Worker A', digipair: 'worker-a' });
    addDigipair('tool-c', { name: 'Tool C', digipair: 'tool-c', metadata: {} });
    writeFileSync(join(path, 'planning.jsonl'), '');
  });

  afterEach(() => rmSync(path, { recursive: true, force: true }));

  it('returns only the lightweight fields, without privates nor variables', async () => {
    // When
    const result = await digipairsSummary({ path, ids: ['worker-b'] }, [], {});

    // Then
    expect(result).toEqual([
      {
        infos: { id: 'worker-b', name: 'Worker B', description: 'B', digipair: 'worker-b' },
        metadata: { remote: true },
      },
    ]);
  });

  it('keeps the order of the given ids and defaults metadata to an empty object', async () => {
    const result = await digipairsSummary({ path, ids: ['worker-a', 'tool-c', 'worker-b'] }, [], {});

    expect(result.map((item: any) => item.infos.id)).toEqual(['worker-a', 'tool-c', 'worker-b']);
    expect(result[0].metadata).toEqual({});
  });

  it('lists the digipairs directory and filters on prefixes when no ids are given', async () => {
    const result = await digipairsSummary({ path, prefixes: ['worker-'] }, [], {});

    expect(result.map((item: any) => item.infos.id).sort()).toEqual(['worker-a', 'worker-b']);
  });

  it('fails when a requested digipair does not exist', async () => {
    await expect(digipairsSummary({ path, ids: ['missing'] }, [], {})).rejects.toThrow();
  });
});
