import { request } from "@/lib/api/client";

export function uploadFile(path: string, file: File, signal?: AbortSignal) {
  const body = new FormData();
  body.set("file", file);
  return request(path, { method: "POST", body, signal });
}
