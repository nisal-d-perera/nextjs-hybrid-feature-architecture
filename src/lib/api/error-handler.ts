import type { ApiErrorBody } from "@/types/api.types";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function responseError(response: Response) {
  const body: Partial<ApiErrorBody> | null = await response.json().catch(() => null);
  const message =
    response.status < 500 && typeof body?.message === "string"
      ? body.message
      : "Request failed (" + response.status + ").";
  return new ApiError(response.status, message);
}
