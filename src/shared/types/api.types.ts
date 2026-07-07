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

  constructor(message: string, status: number, body?: ApiErrorBody) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.body = body;
  }
}
