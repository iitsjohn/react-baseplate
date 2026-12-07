import { expect, test } from "@playwright/test";

test("lifestyle hero automatically cycles through four images", async ({
  page,
}) => {
  await page.goto("/lifestyle");

  const images = page.locator(
    [
      'img[src*="photo-1495474472287"]',
      'img[src*="photo-1500530855697"]',
      'img[src*="photo-1511988617509"]',
      'img[src*="photo-1470770841072"]',
    ].join(", "),
  );

  await expect(images).toHaveCount(4);
  await expect(images.nth(0)).toHaveClass(/opacity-60/);
  await expect(images.nth(1)).toHaveClass(/opacity-0/);
  await expect(images.nth(1)).toHaveClass(/opacity-60/, { timeout: 7000 });
});

test("Slow Mornings modal uses compact preview images", async ({ page }) => {
  await page.goto("/lifestyle");
  await page
    .getByRole("button", { name: "Preview Slow Mornings photos" })
    .click({ position: { x: 20, y: 20 } });

  const previewImages = page
    .getByRole("dialog")
    .locator('img[src*="/images/slow-mornings/modal/"]');

  await expect(previewImages).toHaveCount(13);
  await expect(previewImages.first()).toHaveAttribute("decoding", "async");
  await expect(previewImages.first()).toHaveCSS("object-fit", "contain");
});
