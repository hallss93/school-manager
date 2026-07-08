import { ApiClientError } from '@/shared/types';

import { apiClient } from '../client';
import { emitNetworkError } from '../networkErrorBus';

jest.mock('../networkErrorBus', () => ({
  emitNetworkError: jest.fn(),
}));

const mockedEmit = emitNetworkError as jest.Mock;

function jsonResponse(
  body: unknown,
  init: { ok?: boolean; status?: number } = {},
) {
  return {
    ok: init.ok ?? true,
    status: init.status ?? 200,
    text: async () => (body === undefined ? '' : JSON.stringify(body)),
  } as Response;
}

describe('apiClient', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  it('faz GET e retorna o payload com a chave data', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce(
      jsonResponse({ data: [{ id: 's1' }] }),
    );

    const result = await apiClient.get<{ id: string }[]>('/schools');

    expect(result.data).toEqual([{ id: 's1' }]);
    expect(global.fetch).toHaveBeenCalledWith(
      '/schools',
      expect.objectContaining({ method: 'GET' }),
    );
  });

  it('envolve payloads sem chave data em { data }', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce(
      jsonResponse({ id: 's1', name: 'Escola' }),
    );

    const result = await apiClient.get('/schools/s1');

    expect(result.data).toEqual({ id: 's1', name: 'Escola' });
  });

  it('serializa o corpo e envia Content-Type em POST', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce(
      jsonResponse({ data: { id: 's2' } }),
    );

    await apiClient.post('/schools', { name: 'Nova' });

    const [, options] = (global.fetch as jest.Mock).mock.calls[0];
    expect(options.method).toBe('POST');
    expect(options.body).toBe(JSON.stringify({ name: 'Nova' }));
    expect(options.headers['Content-Type']).toBe('application/json');
  });

  it('lança ApiClientError com status a partir do corpo de erro', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce(
      jsonResponse(
        { error: 'Escola não encontrada', status: 404 },
        {
          ok: false,
          status: 404,
        },
      ),
    );

    await expect(apiClient.get('/schools/x')).rejects.toMatchObject({
      message: 'Escola não encontrada',
      status: 404,
    });
  });

  it('lança ApiClientError genérico quando o corpo de erro é inválido', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce(
      jsonResponse('erro inesperado', { ok: false, status: 500 }),
    );

    await expect(apiClient.get('/schools')).rejects.toMatchObject({
      status: 500,
    });
  });

  it('trata erro de rede e emite no bus', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(
      new TypeError('Network request failed'),
    );

    const promise = apiClient.get('/schools');

    await expect(promise).rejects.toBeInstanceOf(ApiClientError);
    await promise.catch((error: ApiClientError) => {
      expect(error.isNetworkError).toBe(true);
      expect(error.message).toContain('conectar ao servidor');
    });
    expect(mockedEmit).toHaveBeenCalledTimes(1);
  });

  it('trata timeout (AbortError) com mensagem apropriada', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(
      new DOMException('Aborted', 'AbortError'),
    );

    await expect(apiClient.get('/schools')).rejects.toMatchObject({
      isNetworkError: true,
      message: expect.stringContaining('demorou muito'),
    });
  });
});
