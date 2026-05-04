/* import { test as setup } from "@playwright/test";
import { LoginPage } from "../../pages/login.page.js";
import { users } from "../../data/users.js";

// Este script nos siver para contener la sesión autenticada.
setup("authenticate", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto("/");

  // Esto es importante porque prepara el framework para: multi-roles,data driving testing, test mas limpios y escalabilidad real.
  // obviamente esto tiene que ir debajo del goto, ya que como vas a logearte, sin entrar en la pagina.
  await loginPage.login(users.standard.username, users.standard.password);

  await loginPage.login("standard_user", "secret_sauce");

  await page.context().storageState({ path: "auth/storageState.json" });
});
 */

/* import { test as setup } from "@playwright/test";
import { LoginPage } from "../../pages/login.page.js";
import { users } from "../../data/users.js";

setup("authenticate", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto("/"); // primero navegas

  await loginPage.login(users.standard.username, users.standard.password);

  await page.context().storageState({ path: "tests/.auth/storageState.json" });
});

setup("authenticate admin", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto("/");

  // Usamos un usuario diferente para simular el rol de Admin
  await loginPage.login("performance_glitch_user", "secret_sauce");

  // Guardamos en el archivo específico para admin
  await page.context().storageState({ path: "tests/.auth/admin.json" });
}); */
import { test as setup } from "@playwright/test";
import { LoginPage } from "../../pages/login.page.js";
import { users } from "../../data/users.js";

// 1. Setup para Usuario Estándar
setup("authenticate standard", async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Buscamos dinámicamente el usuario 'standard' en nuestro array de datos
  const standardUser = users.find((u) => u.type === "standard");

  await page.goto("/");

  // Usamos los datos encontrados
  await loginPage.login(standardUser.username, standardUser.password);

  // Guardamos la sesión
  await page.context().storageState({ path: "tests/.auth/storageState.json" });
});

// 2. Setup para Usuario Admin (o Performance)
setup("authenticate admin", async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Buscamos el usuario 'performance' o el que necesites como admin
  const adminUser = users.find((u) => u.type === "performance") || users[0]; // Backup por si no existe

  await page.goto("/");

  await loginPage.login(adminUser.username, adminUser.password);

  // Guardamos en un archivo diferente para no sobrescribir al standard
  await page.context().storageState({ path: "tests/.auth/admin.json" });
});
