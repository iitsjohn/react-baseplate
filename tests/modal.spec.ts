import { expect, test } from "@playwright/test";

test("locks body scrolling while the lifestyle modal is open", async ({
  page,
}) => {
  await page.goto("/lifestyle");

  const body = page.locator("body");
  const originalOverflow = await body.evaluate(
    (element) => (element as HTMLElement).style.overflow,
  );

  await page
    .getByRole("button", { name: "Preview Slow Mornings photos" })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect
    .poll(() =>
      body.evaluate((element) => (element as HTMLElement).style.overflow),
    )
    .toBe("hidden");

  await page.getByRole("button", { name: "Close lifestyle details" }).click();
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect
    .poll(() =>
      body.evaluate((element) => (element as HTMLElement).style.overflow),
    )
    .toBe(originalOverflow);
});
