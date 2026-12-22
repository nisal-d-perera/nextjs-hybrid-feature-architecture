import { apiBaseURL } from "./env.config";

export const API_BASE_URL = apiBaseURL ?? "/api";
export const IS_DEMO = !apiBaseURL;
