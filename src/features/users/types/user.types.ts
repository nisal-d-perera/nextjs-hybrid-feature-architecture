import type { z } from "zod";
import type { createUserSchema, userSchema } from "../schemas/user.schema";

export type User = z.infer<typeof userSchema>;
export type CreateUserRequest = z.infer<typeof createUserSchema>;
