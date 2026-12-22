import type { Role } from "@/types/common.types";
import type { User } from "../types/user.types";

export function filterUsers(users: User[], search: string, role?: Role) {
  const term = search.trim().toLowerCase();
  return users.filter(
    (user) =>
      (!role || user.role === role) &&
      (user.name.toLowerCase().includes(term) || user.email.includes(term)),
  );
}
