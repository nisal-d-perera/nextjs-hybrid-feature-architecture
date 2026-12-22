// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { QueryProvider } from "@/providers/QueryProvider";
import { UsersPage } from "@/features/users";
import { mockDirectory } from "../mocks/users";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("renders validated HTTP data through the query provider and Users container", async () => {
  const fetchMock = mockDirectory();
  render(
    <QueryProvider>
      <UsersPage />
    </QueryProvider>,
  );
  expect(await screen.findByText("Jay River")).toBeDefined();
  expect(fetchMock).toHaveBeenCalledWith(
    expect.stringMatching(/\/users$/),
    expect.objectContaining({ signal: expect.any(AbortSignal) }),
  );
});
