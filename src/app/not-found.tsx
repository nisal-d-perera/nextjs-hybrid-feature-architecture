import Link from "next/link";
import { EmptyState } from "@/components/feedback/EmptyState";
import { ROUTES } from "@/constants/routes.constants";

export default function NotFound() {
  return (
    <EmptyState title="Page not found">
      <Link className="action primary" href={ROUTES.dashboard}>
        Open dashboard
      </Link>
    </EmptyState>
  );
}
