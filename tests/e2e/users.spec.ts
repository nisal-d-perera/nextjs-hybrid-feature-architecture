import { expect, test } from "@playwright/test";

test("follows the architecture map and filters the directory through the URL", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/dashboard$/);
  await page.getByRole("button", { name: /Query hook/ }).click();
  await expect(page.getByRole("heading", { name: "Manage server state" })).toBeVisible();
  await page.getByRole("link", { name: "Open users" }).click();
  await page.getByRole("button", { name: "Next page" }).click();
  await expect(page).toHaveURL(/page=2/);
  await page.getByRole("searchbox").pressSequentially("amara");
  await expect(page.getByRole("row", { name: /Amara Silva/ })).toBeVisible();
  await expect(page).toHaveURL(/\/users\?q=amara$/);
  await page.getByRole("link", { name: "Architecture", exact: true }).click();
  await page.getByRole("link", { name: "Open users" }).click();
  await expect(page.getByRole("searchbox")).toHaveValue("");
  await page.getByRole("searchbox").fill("amara");
  await page.getByLabel("Filter by role").selectOption("Viewer");
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page).toHaveURL(/\/users$/);
});

test("rejects duplicate records and keeps new demo users across a reload", async ({ page }) => {
  await page.goto("/users");
  await page.getByRole("button", { name: "Create user" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Full name").fill("Alex Taylor");
  await dialog.getByLabel("Email address").fill("AMARA@example.com");
  await dialog.getByRole("button", { name: "Create user" }).click();
  await expect(dialog.getByRole("alert")).toContainText("already");
  await dialog.getByLabel("Email address").fill("alex@example.com");
  await dialog.getByRole("button", { name: "Create user" }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("row", { name: /Alex Taylor/ })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("row", { name: /Alex Taylor/ })).toBeVisible();
});

test("validates the demo endpoint and rejects malformed input", async ({ request }) => {
  const invalid = await request.post("/api/users", { data: { email: "invalid" } });
  expect(invalid.status()).toBe(400);
  const users = await request.get("/api/users");
  expect(users.ok()).toBe(true);
  expect(await users.json()).toHaveLength(12);
});

test("opens the mobile menu and switches themes", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/dashboard");
  await page.getByRole("button", { name: "Use dark theme" }).click();
  await page.getByRole("button", { name: "Navigation menu" }).click();
  await page.getByRole("link", { name: "Users", exact: true }).click();
  await expect(page.getByRole("table")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
});

test("recovers when the API is unavailable", async ({ page }) => {
  await page.route("**/api/users", (route) =>
    route.fulfill({ status: 503, json: { message: "Unavailable" } }),
  );
  await page.goto("/users");
  const retry = page.getByRole("button", { name: "Try again" });
  await expect(retry).toBeVisible();
  await page.unroute("**/api/users");
  await retry.click();
  await expect(page.getByRole("table")).toBeVisible();
});
