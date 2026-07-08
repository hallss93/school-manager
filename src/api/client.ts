import type { ApiErrorBody, ApiResponse } from '@/shared/types';
import { ApiClientError } from '@/shared/types';

import { API_BASE_URL } from './endpoints';
import { emitNetworkError } from './networkErrorBus';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

type RequestOptions = Omit<RequestInit, 'body' | 'method'> & {
  body?: unknown;
};

const REQUEST_TIMEOUT_MS = 15000;

function createNetworkError(message: string): ApiClientError {
  const error = new ApiClientError(message, 0, undefined, true);
  emitNetworkError(error);
  return error;
}

async function parseJsonSafe(response: Response): Promise<unknown> {
  const text = await response.text();

  if (!text) {
    return undefined;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

function isApiErrorBody(value: unknown): value is ApiErrorBody {
  return (
    typeof value === 'object' &&
    value !== null &&
    'error' in value &&
    typeof value.error === 'string' &&
    'status' in value &&
    typeof value.status === 'number'
  );
}

function buildUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  return `${API_BASE_URL}${path}`;
}

async function request<T>(
  method: HttpMethod,
  path: string,
  options: RequestOptions = {},
): Promise<ApiResponse<T>> {
  const { body, headers, signal, ...rest } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  if (signal) {
    signal.addEventListener('abort', () => controller.abort(), { once: true });
  }

  let response: Response;

  try {
    response = await fetch(buildUrl(path), {
      ...rest,
      method,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw createNetworkError(
        'A conexão demorou muito para responder. Verifique sua internet e tente novamente.',
      );
    }

    throw createNetworkError(
      'Não foi possível conectar ao servidor. Verifique sua conexão com a internet.',
    );
  } finally {
    clearTimeout(timeoutId);
  }

  const payload = await parseJsonSafe(response);

  if (!response.ok) {
    if (isApiErrorBody(payload)) {
      throw new ApiClientError(payload.error, payload.status, payload);
    }

    const message =
      typeof payload === 'object' &&
      payload !== null &&
      'message' in payload &&
      typeof payload.message === 'string'
        ? payload.message
        : `Request failed with status ${response.status}`;

    throw new ApiClientError(message, response.status);
  }

  if (
    typeof payload === 'object' &&
    payload !== null &&
    'data' in payload
  ) {
    return payload as ApiResponse<T>;
  }

  return { data: payload as T };
}

export const apiClient = {
  get<T>(path: string, options?: RequestOptions) {
    return request<T>('GET', path, options);
  },

  post<T>(path: string, body?: unknown, options?: RequestOptions) {
    return request<T>('POST', path, { ...options, body });
  },

  put<T>(path: string, body?: unknown, options?: RequestOptions) {
    return request<T>('PUT', path, { ...options, body });
  },

  patch<T>(path: string, body?: unknown, options?: RequestOptions) {
    return request<T>('PATCH', path, { ...options, body });
  },

  delete<T>(path: string, options?: RequestOptions) {
    return request<T>('DELETE', path, options);
  },
};
