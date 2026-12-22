import "server-only";
import { createUserSchema } from "./schemas/user.schema";
import { demoUsers } from "./server/demo-users";
import type { User } from "./types/user.types";

export { demoUsers };

export function prepareDemoUser(input: unknown) {
  const parsed = createUserSchema.safeParse(input);
  if (!parsed.success) {
    return { status: 400, body: { message: "Check the name, email and role." } };
  }
  if (demoUsers.some((user) => user.email === parsed.data.email)) {
    return { status: 409, body: { message: "This email is already in the directory." } };
  }
  const user: User = { ...parsed.data, id: crypto.randomUUID(), status: "Invited" };
  return { status: 201, body: user };
}
