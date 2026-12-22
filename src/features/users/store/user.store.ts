import { readSession, writeSession } from "@/lib/storage/session-storage";
import { userListSchema } from "../schemas/user.schema";
import type { User } from "../types/user.types";

const key = "strata.demo.users.v1";

export function readDemoUsers() {
  const result = userListSchema.safeParse(readSession(key));
  return result.success ? result.data : [];
}

export function saveDemoUser(user: User) {
  const users = readDemoUsers();
  if (users.some((existing) => existing.email === user.email)) {
    throw new Error("This email is already in the directory.");
  }
  writeSession(key, [user, ...users]);
}
