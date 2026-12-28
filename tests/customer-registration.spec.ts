import { expect, test } from "@playwright/test";

test("registers a new customer", async ({ page }) => {
  const uniqueId = Math.random().toString(36).slice(2, 10);
  const customer = {
    firstName: "Test",
    lastName: "Customer",
    street: "Test Avenue",
    city: "Test City",
    state: "Arizona",
    zipCode: "9090",
    phoneNumber: "99889988",
    ssn: "0000",
    username: `qa${uniqueId}`,
    password: `TestPass${uniqueId}`,
  };

  await page.goto("index.htm");
  await page.getByRole("link", { name: "Register" }).click();
  await page.locator('[id="customer.firstName"]').fill(customer.firstName);
  await page.locator('[id="customer.lastName"]').fill(customer.lastName);
  await page.locator('[id="customer.address.street"]').fill(customer.street);
  await page.locator('[id="customer.address.city"]').fill(customer.city);
  await page.locator('[id="customer.address.state"]').fill(customer.state);
  await page.locator('[id="customer.address.zipCode"]').fill(customer.zipCode);
  await page.locator('[id="customer.phoneNumber"]').fill(customer.phoneNumber);
  await page.locator('[id="customer.ssn"]').fill(customer.ssn);
  await page.locator('[id="customer.username"]').fill(customer.username);
  await page.locator('[id="customer.password"]').fill(customer.password);
  await page.locator("#repeatedPassword").fill(customer.password);
  await page.getByRole("button", { name: "Register" }).click();

  await expect(
    page.getByText(
      "Your account was created successfully. You are now logged in.",
      { exact: true },
    ),
  ).toBeVisible();
});
