export function jsonHeaders(init?: HeadersInit) {
  const headers = new Headers(init);
  headers.set("Accept", "application/json");
  return headers;
}
