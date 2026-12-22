import { Workflow, UsersRound } from "lucide-react";
import { ROUTES } from "@/constants/routes.constants";

export const navigation = [
  { href: ROUTES.dashboard, label: "Architecture", icon: Workflow },
  { href: ROUTES.users, label: "Users", icon: UsersRound },
];
