export type ApiResponse<T> = {
  data: T;
  message?: string;
};

export type ApiError = {
  code: string;
  message: string;
  errors: Record<string, string[]>;
};
