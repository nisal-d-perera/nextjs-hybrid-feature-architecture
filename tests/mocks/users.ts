import { vi } from "vitest";
import { sampleUser } from "../fixtures/users";

export function mockDirectory() {
  const fetchMock = vi.fn().mockResolvedValueOnce(Response.json([sampleUser]));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}
