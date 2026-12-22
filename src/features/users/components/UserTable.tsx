import { Badge } from "@/components/ui/Badge";
import { Table } from "@/components/ui/Table";
import { initials } from "@/utils/string.utils";
import type { User } from "../types/user.types";

export function UserTable({ users }: { users: User[] }) {
  return (
    <Table aria-label="User directory">
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col" className="hidden sm:table-cell">
            Email
          </th>
          <th scope="col">Role</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        {users.map(({ id, name, email, role, status }) => (
          <tr key={id} className="hover:bg-hover">
            <td>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="hidden size-9 shrink-0 sm:grid place-items-center rounded-full text-xs font-semibold bg-tint text-primary"
                >
                  {initials(name)}
                </span>
                <div className="min-w-0">
                  <p className="font-medium wrap-anywhere">{name}</p>
                  <p className="text-xs text-muted sm:hidden wrap-anywhere">{email}</p>
                </div>
              </div>
            </td>
            <td className="text-muted hidden sm:table-cell wrap-anywhere">{email}</td>
            <td>{role}</td>
            <td>
              <Badge tone={status === "Active" ? "success" : "pending"}>{status}</Badge>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
