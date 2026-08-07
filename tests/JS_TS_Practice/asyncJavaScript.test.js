import { test, expect } from "@playwright/test";

test("Testing the timeout", async ({ page }) => {
  console.log("Start");
  await new Promise((resolve) =>
    setTimeout(() => {
      console.log("Login API Completed");
      resolve();
    }, 100),
  );
  console.log("End");
});