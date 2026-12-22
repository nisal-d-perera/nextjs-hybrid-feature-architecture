"use client";

import { EmptyState } from "@/components/feedback/EmptyState";
import { Button } from "@/components/ui/Button";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <EmptyState title="This page couldn’t load">
      <Button onClick={retry}>Try again</Button>
    </EmptyState>
  );
}
