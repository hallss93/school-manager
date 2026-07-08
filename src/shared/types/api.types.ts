export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiErrorBody {
  error: string;
  status: number;
}

export class ApiClientError extends Error {
  readonly status: number;
  readonly body?: ApiErrorBody;
  readonly isNetworkError: boolean;

  constructor(
    message: string,
    status: number,
    body?: ApiErrorBody,
    isNetworkError = false,
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.body = body;
    this.isNetworkError = isNetworkError;
  }
}
