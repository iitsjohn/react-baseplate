import { expect, test, type Page } from "@playwright/test";

test.describe("Portfolio inquiry form", () => {
  test("[1 - basic] renders the page and its main fields", async ({ page }) => {
    await page.goto("/portfolio-inquiry");

    await expect(
      page.getByRole("heading", { name: "Tell me about your idea." }),
    ).toBeVisible();
    await expect(page.getByRole("note")).toContainText(
      "This form isn’t connected yet",
    );
    await expect(page.getByLabel("Your name")).toBeVisible();
    await expect(page.getByLabel("Email address")).toBeVisible();
    await expect(
      page.getByLabel("What content would you like on your portfolio?"),
    ).toBeVisible();
  });

  test("[2 - browser validation] blocks an empty submission", async ({
    page,
  }) => {
    await page.goto("/portfolio-inquiry");

    const nameField = page.getByLabel("Your name");
    const emailField = page.getByLabel("Email address");
    const overviewField = page.getByLabel(
      "What content would you like on your portfolio?",
    );

    await expect(nameField).toHaveAttribute("required", "");
    await expect(emailField).toHaveAttribute("type", "email");
    await expect(overviewField).toHaveAttribute("required", "");

    await page.getByRole("button", { name: "Submit idea" }).click();

    await expect(nameField).toBeFocused();
    await expect(page.getByRole("alert")).toHaveCount(0);
  });

  test("[3 - action validation] reports errors and keeps entered values", async ({
    page,
  }) => {
    await page.goto("/portfolio-inquiry");

    const nameField = page.getByLabel("Your name");
    const emailField = page.getByLabel("Email address");
    const overviewField = page.getByLabel(
      "What content would you like on your portfolio?",
    );

    await nameField.fill("Jordan Example");
    await emailField.fill("jordan@example");
    await overviewField.fill("A short introduction and selected projects");
    await page.getByRole("button", { name: "Submit idea" }).click();

    await expect(page.getByRole("alert")).toContainText(
      "Please fix the highlighted fields",
    );
    await expect(emailField).toHaveAttribute("aria-invalid", "true");
    await expect(emailField).toHaveValue("jordan@example");
    await expect(page.locator("#email-error")).toBeVisible();

    await emailField.fill("jordan@example.com");
    await expect(emailField).toHaveAttribute("aria-invalid", "false");
    await expect(page.locator("#email-error")).toHaveCount(0);
    await expect(page.getByRole("alert")).toHaveCount(0);

    await emailField.fill("jordan@example");
    await expect(emailField).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#email-error")).toBeVisible();
  });

  test("[4 - complete flow] validates a complete inquiry without sending it", async ({
    page,
  }) => {
    await page.goto("/portfolio-inquiry");
    await fillValidInquiry(page);
    await page.getByRole("button", { name: "Submit idea" }).click();

    await expect(page.getByRole("status")).toContainText(
      "nothing has been sent or saved",
    );
    await expect(page.getByRole("status")).toContainText(
      "Submission handling isn’t set up yet",
    );

    const overviewField = page.getByLabel(
      "What content would you like on your portfolio?",
    );
    const submittedOverview =
      "An introduction, selected projects, and my experience.";
    await overviewField.fill(`${submittedOverview} More details.`);
    await expect(page.getByRole("status")).toHaveCount(0);

    await overviewField.fill(submittedOverview);
    await expect(page.getByRole("status")).toBeVisible();
  });
});

async function fillValidInquiry(page: Page) {
  await page.getByLabel("Your name").fill("Jordan Example");
  await page.getByLabel("Email address").fill("jordan@example.com");
  await page
    .getByLabel("What content would you like on your portfolio?")
    .fill("An introduction, selected projects, and my experience.");
}
