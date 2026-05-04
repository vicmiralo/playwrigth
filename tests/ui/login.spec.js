/* // test -> define el test (una funcion constructora) / expect -> hace assertions (comprobaciones/validaciones)
import { test, expect } from "@playwright/test";

// page es una pestaña limpia del navegador, que la funcion "test" le pide al playwright
test("Login válido en Saucedemo", async ({ page }) => {
  // 1️⃣ Navegar a la web (abre la URL) (Si falla la carga → el test falla.)
  await page.goto("https://www.saucedemo.com/");

  // 2️⃣ Rellenar usuario (busca el campo "user-name" y lo rellena con "standard_user") (Si el selector no existe → falla.)
  await page.fill("#user-name", "standard_user");

  // 3️⃣ Rellenar password (busca el campo "password" y lo rellena con "secret_sauce") (Si el selector no existe → falla.)
  await page.fill("#password", "secret_sauce");

  // 4️⃣ Click en login (hace click real en el boton "login-button")
  await page.click("#login-button");

  // 5️⃣ Verificar que estamos en inventario
  // Espera automáticamente hasta que la URL contenga "inventory". No necesita sleeps (porque playwright ya introduce auto-waiting), playwright espera solo.
  expect(page).toHaveURL(/inventory/);
});
 */
// SI AÑADIMOS PAGES PARA HACER UN SCRIPT MAS CONSISTENTE A POSIBLES CAMBIOS FUTUROS, QUEDARIA TAL QUE ASI:
//Esto resuelve problemas de mantenimiento futuros

/* import { test, expect } from "@playwright/test"; */
/* import { LoginPage } from "../../pages/login.page.js"; */

// Se cambia ahora con la nueva implementacion de test-fixture
import { test, expect } from "../fixtures/test-fixtures.js";

import { users } from "../../data/users";

test.describe("Login parametrizado", () => {
  for (const user of users) {
    test(`Login con usuario ${user.type}`, async ({ loginPage }) => {
      await loginPage.page.goto("/");
      await loginPage.login(user.username, user.password);

      if (user.expectedUrl) {
        await expect(loginPage.page).toHaveURL(user.expectedUrl);
      }

      if (user.expectedError) {
        await expect(loginPage.page.locator(".error-message")).toHaveText(
          user.expectedError,
        );
      }
    });
  }
});

// beforeEach -> se ejecuta antes de cada test.
// test.beforeEach(async ({ page }) => {
/* test("Login válido", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto("https://www.saucedemo.com/");
  await loginPage.login("standard_user", "secret_sauce");
  await expect(page).toHaveURL(/inventory/);
}); */

// ya no necesitamos hacer login, por que la sesion esta cargada (con auth)

/* test("Añadir producto al carrito", async ({ page }) => { */
//// Usamos el objeto loginPage que el fixture ya instanció
// Accedemos a su propiedad interna 'page' para navegar

/* test("Añadir producto al carrito", async ({ loginPage }) => { */
// // El fixture ya hizo el login (vía cookies) y el goto (vía fixture)
test("Añadir producto al carrito", async ({ inventoryPage }) => {
  // No hace falta poner la url entera, por que ya se ha puesto en el use de config
  /* await loginPage.page.goto("/inventory.html"); */ // No hace falta ya que en el fixture ya esta contemplado este goto
  // await loginPage.page.click(".inventory_item button"); No hace falta ya que en el fixture ya esta contemplado el click al boton

  // Añadimos el primer producto
  await inventoryPage.addFirstProduct();

  // Verificamos que el carrito suba a 1
  await expect(inventoryPage.cartBadge).toHaveText("1");

  /* await expect(loginPage.page.locator(".shopping_cart_badge")).toHaveText("1"); */
});
