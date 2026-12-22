"use client";

import { useSearchParams } from "next/navigation";
import { PAGE_SIZE } from "@/constants/pagination.constants";
import { pageSchema } from "@/schemas/pagination.schema";
import type { Page } from "@/types/pagination.types";

export function usePagination<T>(items: T[]): Page<T> {
  const params = useSearchParams();
  const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const page = Math.min(pageSchema.parse(params.get("page")), pageCount);
  const start = (page - 1) * PAGE_SIZE;
  return { items: items.slice(start, start + PAGE_SIZE), page, pageCount, total: items.length };
}
