import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/constants/routes.constants";
import { RequestFlow } from "../components/RequestFlow";

export function DashboardPage() {
  return (
    <>
      <div className="mb-7 flex items-center justify-between flex-wrap gap-5">
        <div>
          <h1>Architecture explorer</h1>
          <p className="mt-2 text-muted text-[15px]">
            Trace a request from the Users page to the demo API.
          </p>
        </div>
        <Link className="action primary" href={ROUTES.users}>
          Open users <ArrowUpRight size={17} />
        </Link>
      </div>
      <RequestFlow />
    </>
  );
}
