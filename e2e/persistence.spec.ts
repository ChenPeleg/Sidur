import { expect, test } from "./fixtures";

test("keeps a new order after a reload", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    const deleteButtons = main.getByRole("button", { name: "delete" });
    await expect(deleteButtons.first()).toBeVisible();
    const ordersBefore = await deleteButtons.count();

    await main.getByRole("button", { name: "add" }).click();
    await main.getByText("הזמנה חדשה").click();
    await main.getByLabel("שם", { exact: true }).fill("דנה");
    await main.getByLabel("זמני יציאה").fill("09:15");
    await main.getByRole("button", { name: "סיום" }).click();
    await expect(main.getByLabel("שם", { exact: true })).toBeHidden();
    await expect(main.getByText(/09:15.* דנה/)).toBeVisible();

    await page.reload();

    await expect(main.getByText(/09:15.* דנה/)).toBeVisible();
    await expect(deleteButtons).toHaveCount(ordersBefore + 1);
});

test("keeps a deleted order deleted after a reload", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    const order = main.getByText("08:00 חן פלג במשגב");
    await expect(order).toBeVisible();

    // The first order in the list is the one above
    await main.getByRole("button", { name: "delete" }).first().click();
    await expect(order).toBeHidden();

    await page.reload();

    await expect(main.getByText("07:20 אורה אל כרמיאל")).toBeVisible();
    await expect(order).toBeHidden();
});

test("builds a sketch from the orders and keeps it after a reload", async ({
    page,
}) => {
    await page.goto("/#/sketch");
    const main = page.getByRole("main");

    await main.getByRole("button", { name: "צור סקיצה חדשה" }).click();
    // An order that the app gave to a car, and the list of those it could not place
    await expect(main.getByText("איילת במשגב")).toBeVisible();
    await expect(main.getByText("הזמנות לטיפול")).toBeVisible();

    await page.reload();

    await expect(main.getByText("איילת במשגב")).toBeVisible();
});
