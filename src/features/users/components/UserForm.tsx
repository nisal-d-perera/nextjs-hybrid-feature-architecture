import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormField } from "@/components/forms/FormField";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Spinner } from "@/components/feedback/Spinner";
import { ROLES } from "@/constants/roles.constants";
import { IS_DEMO } from "@/config/api.config";
import { createUserSchema } from "../schemas/user.schema";
import type { CreateUserRequest } from "../types/user.types";

type UserFormProps = {
  onSubmit: (data: CreateUserRequest) => void;
  onCancel: () => void;
  busy: boolean;
  error?: string;
};

export function UserForm({ onSubmit, onCancel, busy, error }: UserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateUserRequest>({
    resolver: zodResolver(createUserSchema),
    defaultValues: { role: "Viewer" },
  });
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
      {IS_DEMO && (
        <p className="text-sm text-muted">
          Use sample details. The new record stays in this tab and no email is sent.
        </p>
      )}
      <FormField id="name" label="Full name" error={errors.name?.message}>
        <Input
          id="name"
          autoComplete="off"
          {...register("name")}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name && "name-error"}
        />
      </FormField>
      <FormField id="email" label="Email address" error={errors.email?.message}>
        <Input
          type="email"
          id="email"
          autoComplete="off"
          {...register("email")}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email && "email-error"}
        />
      </FormField>
      <FormField id="role" label="Role" error={errors.role?.message}>
        <Select
          id="role"
          {...register("role")}
          aria-invalid={!!errors.role}
          aria-describedby={errors.role && "role-error"}
        >
          {ROLES.map((role) => (
            <option key={role}>{role}</option>
          ))}
        </Select>
      </FormField>
      {error && (
        <p role="alert" className="text-alert text-sm">
          {error}
        </p>
      )}
      <div className="flex gap-3 justify-end">
        <Button variant="secondary" disabled={busy} onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={busy}>
          {busy && <Spinner />}Create user
        </Button>
      </div>
    </form>
  );
}
