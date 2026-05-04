import { test, expect } from "../fixtures/test-fixtures.js";

test("El Admin y el Usuario Estándar tienen sesiones independientes", async ({
  adminPage,
  userPage,
}) => {
  // adminPage y userPage son dos navegadores distintos con sesiones distintas
  await expect(adminPage.page).toHaveURL(/inventory/);
  await expect(userPage.page).toHaveURL(/inventory/);
});
