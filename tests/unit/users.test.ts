import { expect, it } from "vitest";
import { createUserSchema } from "@/features/users/schemas/user.schema";
import { filterUsers } from "@/features/users/utils/user.utils";
import { pageSchema } from "@/schemas/pagination.schema";
import { sampleUser } from "../fixtures/users";

it("normalizes user input and rejects extra or unrecognized fields", () => {
  const input = { name: " Jay River ", email: " JAY@example.com ", role: "Viewer" };
  expect(createUserSchema.parse(input)).toEqual({
    name: "Jay River",
    email: "jay@example.com",
    role: "Viewer",
  });
  expect(createUserSchema.safeParse({ ...input, status: "Active" }).success).toBe(false);
  expect(createUserSchema.safeParse({ ...input, role: "Superuser" }).success).toBe(false);
});

it("combines name or email search with the role filter", () => {
  expect(filterUsers([sampleUser], " RIVER", "Editor")).toEqual([sampleUser]);
  expect(filterUsers([sampleUser], "@example", "Admin")).toEqual([]);
});

it.each([null, "0", "-2", "1.5", "wrong"])("falls back to the first page for %s", (value) => {
  expect(pageSchema.parse(value)).toBe(1);
});
