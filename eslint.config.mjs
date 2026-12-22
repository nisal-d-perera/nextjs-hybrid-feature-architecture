import { readdirSync } from "node:fs";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const directories = (path) =>
  readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
const shared = directories("src").filter((name) => !["app", "features"].includes(name));
const features = directories("src/features");

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "test-results/**",
    "playwright-report/**",
  ]),
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "import/no-cycle": "error",
      "import/no-restricted-paths": [
        "error",
        {
          zones: [
            ...shared.map((name) => ({
              target: "./src/" + name,
              from: ["./src/features", "./src/app"],
              message: "Shared code must be independent of features and routes.",
            })),
            {
              target: "./src/features",
              from: "./src/app",
              message: "Features must be independent of routes.",
            },
            ...features.map((name) => ({
              target: [
                "./src/app",
                ...features
                  .filter((other) => other !== name)
                  .map((other) => "./src/features/" + other),
              ],
              from: "./src/features/" + name,
              except: ["./index.ts", "./server.ts"],
              message: "Use the feature's public index.ts or server.ts entry point.",
            })),
          ],
        },
      ],
    },
  },
]);
