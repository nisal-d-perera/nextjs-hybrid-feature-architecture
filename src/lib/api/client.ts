import { API_BASE_URL } from "@/config/api.config";
import { responseError } from "./error-handler";
import { jsonHeaders } from "./interceptors";

export async function request(path: string, init: RequestInit = {}): Promise<unknown> {
  const response = await fetch(API_BASE_URL + path, {
    ...init,
    headers: jsonHeaders(init.headers),
  });
  if (!response.ok) throw await responseError(response);
  return response.json();
}
