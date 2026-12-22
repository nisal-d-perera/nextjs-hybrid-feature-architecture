"use client";

import { Plus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useState, useTransition } from "react";
import { Pagination } from "@/components/common/Pagination";
import { SearchBar } from "@/components/common/SearchBar";
import { EmptyState } from "@/components/feedback/EmptyState";
import { Skeleton } from "@/components/feedback/Skeleton";
import { Toast } from "@/components/feedback/Toast";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { IS_DEMO } from "@/config/api.config";
import { ROLES } from "@/constants/roles.constants";
import { useDisclosure } from "@/hooks/useDisclosure";
import { usePagination } from "@/hooks/usePagination";
import { formatNumber } from "@/utils/number.utils";
import { CreateUserModal } from "../components/CreateUserModal";
import { UserTable } from "../components/UserTable";
import { useUsers } from "../hooks/useUsers";
import { filterUsers } from "../utils/user.utils";

export function UsersPage() {
  return (
    <Suspense fallback={<Skeleton />}>
      <Directory />
    </Suspense>
  );
}

function Directory() {
  const users = useUsers();
  const create = useDisclosure();
  const [notice, setNotice] = useState("");
  const dismiss = useCallback(() => setNotice(""), []);
  const params = useSearchParams();
  // Keep typing synchronous while Next.js applies the new URL in a transition.
  const [draft, setDraft] = useState("");
  const [isTyping, startSearch] = useTransition();
  const search = isTyping ? draft : (params.get("q") ?? "");
  const role = ROLES.find((option) => option === params.get("role"));
  const filtered = filterUsers(users.data ?? [], search, role);
  const page = usePagination(filtered);

  function update(key: "q" | "role" | "page", value: string) {
    const url = new URL(window.location.href);
    if (key !== "page") url.searchParams.delete("page");
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    if (key === "page") window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
  }

  function clearFilters() {
    window.history.replaceState(null, "", window.location.pathname);
  }

  return (
    <>
      <div className="flex justify-between flex-wrap items-center gap-4 mb-7">
        <div>
          <h1>Users</h1>
          <p className="mt-2 text-muted text-[15px]">
            {IS_DEMO
              ? "Explore the sample directory. New users stay in this tab."
              : "Browse and add people in your directory."}
          </p>
        </div>
        <Button onClick={create.open} disabled={!users.data}>
          <Plus size={17} />
          Create user
        </Button>
      </div>
      <section className="surface overflow-hidden" aria-label="Directory">
        <div className="flex flex-wrap gap-3 justify-between p-5">
          <SearchBar
            label="Search by name or email"
            value={search}
            onChange={(value) => {
              setDraft(value);
              startSearch(() => update("q", value));
            }}
          />
          <div className="w-full sm:w-40">
            <Select
              aria-label="Filter by role"
              value={role ?? ""}
              onChange={(event) => update("role", event.target.value)}
            >
              <option value="">All roles</option>
              {ROLES.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </Select>
          </div>
        </div>
        {users.isPending && <Skeleton />}
        {users.isError && (
          <EmptyState title="Couldn’t load the directory">
            <Button variant="secondary" onClick={() => users.refetch()}>
              Try again
            </Button>
          </EmptyState>
        )}
        {users.isSuccess &&
          (page.total ? (
            <>
              <UserTable users={page.items} />
              <div className="flex items-center justify-between gap-3 p-5">
                <p className="text-sm text-muted" role="status">
                  {formatNumber(page.total)} {page.total === 1 ? "user" : "users"}
                </p>
                <Pagination
                  page={page.page}
                  pageCount={page.pageCount}
                  onChange={(value) => update("page", String(value))}
                />
              </div>
            </>
          ) : (
            <EmptyState title={search || role ? "No matching users" : "No users yet"}>
              {(search || role) && (
                <Button variant="secondary" onClick={clearFilters}>
                  Clear filters
                </Button>
              )}
            </EmptyState>
          ))}
      </section>
      {create.isOpen && (
        <CreateUserModal
          onClose={create.close}
          onCreated={() => {
            create.close();
            clearFilters();
            setNotice("User created");
          }}
        />
      )}
      {notice && <Toast message={notice} onDismiss={dismiss} />}
    </>
  );
}
