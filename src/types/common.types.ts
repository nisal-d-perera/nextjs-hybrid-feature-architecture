import type { ROLES } from "@/constants/roles.constants";
import type { STATUSES } from "@/constants/status.constants";

export type Role = (typeof ROLES)[number];
export type Status = (typeof STATUSES)[number];
