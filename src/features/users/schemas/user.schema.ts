import { z } from "zod";
import { ROLES } from "@/constants/roles.constants";
import { STATUSES } from "@/constants/status.constants";
import { nameSchema } from "@/schemas/common.schema";
import { emailSchema } from "@/schemas/email.schema";

export const createUserSchema = z.strictObject({
  name: nameSchema,
  email: emailSchema,
  role: z.enum(ROLES),
});

export const userSchema = createUserSchema.extend({
  id: z.string().min(1),
  status: z.enum(STATUSES),
});

export const userListSchema = z.array(userSchema);
