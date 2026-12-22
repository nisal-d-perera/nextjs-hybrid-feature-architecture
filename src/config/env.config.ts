import { z } from "zod";

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL?.trim().replace(/\/+$/, "");

export const apiBaseURL = baseURL
  ? z
      .url({ protocol: /^https?$/ })
      .refine((value) => {
        const url = new URL(value);
        return !url.username && !url.password && !url.search && !url.hash;
      }, "Use a public API base URL without credentials, query parameters or fragments")
      .parse(baseURL)
  : undefined;
