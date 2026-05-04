// @ts-check
import { defineConfig, devices } from "@playwright/test";

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */

// Esto solamente ayuda a tener autocompletado y validacion ( No obligatorio, solo buena practica)
export default defineConfig({
  testDir: "./tests",
  /* Run tests in files in parallel */

  // Los tests dentro de un mismo archivo pueden ejecutarse en paralelo ( en proyectos grandes, acelera muchisimo)
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */

  // Basicamente son los reintentos permitidos, por ejemplo, si estamos en CI -> reintenta 2 veces. Si esta en local 0.
  //  Esto sirve para reducir falsos fallos en pipeline.
  retries: process.env.CI ? 2 : 0,

  /* Opt out of parallel tests on CI. */
  // Limitante para trabajadores, por ejemplo en este caso: El CI limita a 1 worker, pero en local usa los cores disponibles.
  // Worker -> Proceso que ejecuta el test (SW)
  // Core -> El motor que le da potencia a ese proceso (HW)
  workers: process.env.CI ? 1 : undefined,

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  // Esto generará un reporte visual.
  reporter: "html",

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    baseURL: "https://www.saucedemo.com",
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    // Esto hace que si un test falla y se reintenta, guarde la traza
    trace: "on-first-retry",
  },

  /* Configure projects for major browsers */
  // Al ejecutarse el config en Chrome, firefox y WebKit (Safari), significa que cada test se ejecuta 3 veces.
  projects: [
    // Esto le dice a Playwright: Antes de ejecutar tests en chromium/firefox/webkit, ejecuta primero el proyecto setup
    {
      name: "setup",
      testMatch: /auth\.setup\.js/,
    },
    // LOGUEADO
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "tests/.auth/storageState.json",
      },
      dependencies: ["setup"],
    },

    {
      name: "firefox",
      use: {
        ...devices["Desktop Firefox"],
        storageState: "tests/.auth/storageState.json",
      },
      dependencies: ["setup"], // esto sirve para que no se corrompa por ejemplo la password de entrada
    },

    {
      name: "webkit",
      use: {
        ...devices["Desktop Safari"],
        storageState: "tests/.auth/storageState.json",
      },
      dependencies: ["setup"],
    },

    // Error login
    {
      name: "login-tests",
      use: {
        ...devices["Desktop Chrome"],
        // Este proyecto NO usa sesión, siempre empieza limpio
        storageState: { cookies: [], origins: [] },
      },
      // Este proyecto SOLO ejecuta el archivo de login
      testMatch: /.*login\.spec\.js/,
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
