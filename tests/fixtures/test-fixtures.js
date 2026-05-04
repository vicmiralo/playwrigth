/* // Este script sirve para no tener que instanciar la pagina de login manualmente en cada uno de los test.
// Es decir, al extender el test base, se inyecta la pagina como un argumento mas

import { test as base } from "@playwright/test";
import { LoginPage } from "../../pages/login.page.js";
import { InventoryPage } from "../../pages/inventory.page.js";

// base.extend: Crea una versión "personalizada" de Playwright que conoce tus objetos.
export const test = base.extend({
  // loginPage: async ({ page }, use): Define el nombre de la propiedad que podrás pedirle a los tests.
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    // todo lo que se ponga antes del use es "Setup"
    await use(loginPage);
    // todo lo que se ponga despues del use es "Teardown (limpieza al terminar el test)"
  },

  // Fixture de Inventario (PRO: Navega automáticamente)
  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new InventoryPage(page);
    await page.goto("/inventory.html"); // <-- Navegación automática
    await use(inventoryPage);
  },
  // usamos browser en vez de page, para darle diferente estado a admin y normal.
  adminPage: async ({ browser }, use) => {
    // 1. Crear el contexto con el archivo generado en el setup usamos el browser en vez de page, para diferenciar admin de normal.
    const context = await browser.newContext({
      storageState: "tests/.auth/admin.json",
    });

    // 2. Crear la página dentro de ese contexto
    const page = await context.newPage();

    // 3. (Opcional) Navegar automáticamente si quieres ahorrar ese paso en el test
    await page.goto("/inventory.html");

    // 4. Entregar el Page Object al test
    const inventoryPage = new InventoryPage(page);
    await use(inventoryPage);

    // 5. Limpieza automática tras el test
    await context.close();
  },
});

// export { expect }: Se hace para que cuando importes test de este archivo, también puedas
// importar expect desde aquí mismo, manteniendo la consistencia.
export { expect } from "@playwright/test";
export { expect } from "@playwright/test";
 */
import { test as base } from "@playwright/test";
import { LoginPage } from "../../pages/login.page.js";
import { InventoryPage } from "../../pages/inventory.page.js";

export const test = base.extend({
  // Para tests que necesiten login manual
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // Para tests que van directos al inventario con sesión estándar
  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new InventoryPage(page);
    await page.goto("/inventory.html");
    await use(inventoryPage);
  },

  // Fixture Multi-rol: Usuario Estándar
  userPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: "tests/.auth/storageState.json",
    });
    const page = await context.newPage();
    const inventoryPage = new InventoryPage(page);

    await page.goto("https://www.saucedemo.com/inventory.html");

    await use(inventoryPage);
    await context.close();
  },

  // Fixture Multi-rol: Administrador
  adminPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: "tests/.auth/admin.json",
    });
    const page = await context.newPage();
    const inventoryPage = new InventoryPage(page);

    await page.goto("https://www.saucedemo.com/inventory.html");

    await use(inventoryPage);
    await context.close();
  },
});

export { expect } from "@playwright/test";
