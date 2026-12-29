import { expect, test } from "./fixtures";

test("opens on the orders of the example sidur", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveURL(/#\/orders$/);
    await expect(page.getByRole("combobox")).toHaveText("סידור לדוגמה");
    await expect(page.getByRole("button", { name: "שלגיה" })).toBeVisible();
    await expect(page.getByText("08:00 חן פלג במשגב")).toBeVisible();
});

test("moves between orders, sketch and locations", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");

    await page.getByRole("link", { name: "סקיצה" }).click();
    await expect(page).toHaveURL(/#\/sketch$/);
    await expect(
        main.getByRole("button", { name: "צור סקיצה חדשה" })
    ).toBeVisible();

    await page.getByRole("link", { name: "מקומות" }).click();
    await expect(page).toHaveURL(/#\/locations$/);
    await expect(main.getByText("הגדרת מקומות ומסלולים")).toBeVisible();

    await page.getByRole("link", { name: "הזמנות" }).click();
    await expect(page).toHaveURL(/#\/orders$/);
    await expect(main.getByText("08:00 חן פלג במשגב")).toBeVisible();
});

test("opens a view directly from its address", async ({ page }) => {
    await page.goto("/#/locations");

    await expect(page.getByText("הגדרת מקומות ומסלולים")).toBeVisible();
});
