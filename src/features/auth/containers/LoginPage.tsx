"use client";

import { Layers } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { FormField } from "@/components/forms/FormField";
import { ROUTES } from "@/constants/routes.constants";
import { useProfile } from "@/providers/AuthProvider";

export function LoginPage() {
  const { name, chooseProfile } = useProfile();
  const router = useRouter();
  return (
    <form
      className="surface w-full max-w-sm grid gap-5 p-8"
      onSubmit={(event) => {
        event.preventDefault();
        chooseProfile(String(new FormData(event.currentTarget).get("profile")));
        router.push(ROUTES.dashboard);
      }}
    >
      <Layers size={36} className="text-primary" />
      <h1>Choose a profile</h1>
      <p className="text-sm text-muted">
        This demo changes the name in your header. All pages are public.
      </p>
      <FormField label="Demo profile" id="profile">
        <Select key={name} name="profile" id="profile" defaultValue={name}>
          <option>Demo user</option>
          <option>Amara Silva</option>
          <option>Elliot Chen</option>
        </Select>
      </FormField>
      <Button type="submit">Continue</Button>
    </form>
  );
}
