import { z } from "zod";

export const nameSchema = z.string().trim().min(2, "Enter at least two characters.").max(80);
