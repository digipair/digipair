import { jest } from '@jest/globals';
import { resolve } from 'path';

jest.mock('cel-js', () => ({}));
jest.mock('feelin', () => ({}));
jest.mock('@digipair/engine', () => ({ executePinsList: jest.fn(), config: { set: jest.fn() } }));

import { AppController } from './app.controller';

describe('AppController avatar', () => {
  const controller = new AppController({} as any);

  const response = () => {
    const res: any = { headersSent: false };
    res.status = jest.fn(() => res);
    res.send = jest.fn(() => res);
    res.sendFile = jest.fn();
    return res;
  };

  beforeEach(() => {
    process.env.DIGIPAIR_FACTORY_PATH = '/factory';
  });

  it('serves the avatar file of the digipair, revalidated by the browser', async () => {
    // Given
    const res = response();

    // When
    await controller.avatar(res, 'worker-test');

    // Then
    expect(res.sendFile).toHaveBeenCalledWith(
      resolve('/factory') + '/digipairs/worker-test/avatar.png',
      { headers: { 'Cache-Control': 'no-cache' } },
      expect.any(Function),
    );
  });

  it('refuses an id that could leave the digipairs directory', async () => {
    // Given
    const res = response();

    // When
    await controller.avatar(res, '..');

    // Then
    expect(res.sendFile).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(404);
  });

  it('answers 404 when the avatar does not exist', async () => {
    // Given
    const res = response();
    res.sendFile = jest.fn((_path: string, _options: any, callback: (err?: Error) => void) =>
      callback(new Error('ENOENT')),
    );

    // When
    await controller.avatar(res, 'worker-missing');

    // Then
    expect(res.status).toHaveBeenCalledWith(404);
  });
});
