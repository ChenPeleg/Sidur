import { expect, test as base } from "@playwright/test";

/**
 * Every test runs in a new browser context, so local storage starts empty and
 * the app shows its built-in example (src/services/fixtures/sidur-default.json).
 *
 * An error that the app throws in the browser fails the test. The exception is
 * Redux Toolkit's development check for reducers that change the state in place:
 * several reducers still do (see _plan/02-code-refactoring-plan.md). When they no
 * longer do, remove `KNOWN_ERROR`.
 */
const KNOWN_ERROR = "A state mutation was detected";

export const test = base.extend<{ failOnPageErrors: void }>({
    failOnPageErrors: [
        async ({ page }, use) => {
            const errors: string[] = [];
            page.on("pageerror", (error) => {
                if (!error.message.startsWith(KNOWN_ERROR)) {
                    errors.push(error.message);
                }
            });
            await use();
            expect(errors, "errors thrown in the browser").toEqual([]);
        },
        { auto: true },
    ],
});

export { expect };
