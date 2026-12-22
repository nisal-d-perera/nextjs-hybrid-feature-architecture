import { IS_DEMO } from "@/config/api.config";
import { request } from "@/lib/api/client";
import { USERS_ENDPOINT } from "../constants/user.constants";
import { userListSchema, userSchema } from "../schemas/user.schema";
import { readDemoUsers, saveDemoUser } from "../store/user.store";
import type { CreateUserRequest } from "../types/user.types";

export async function listUsers(signal?: AbortSignal) {
  const data = await request(USERS_ENDPOINT, { signal });
  const users = userListSchema.parse(data);
  return IS_DEMO ? [...readDemoUsers(), ...users] : users;
}

export async function createUser(input: CreateUserRequest) {
  const data = await request(USERS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const user = userSchema.parse(data);
  if (IS_DEMO) saveDemoUser(user);
  return user;
}
