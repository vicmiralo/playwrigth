/* export class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = "#user-name";
    this.passwordInput = "#password";
    this.loginButton = "#login-button";
  }

  async login(user, pass) {
    await this.page.fill(this.usernameInput, user);
    await this.page.fill(this.passwordInput, pass);
    await this.page.click(this.loginButton);
  }
} */
export class LoginPage {
  constructor(page) {
    this.page = page;

    // Playwright recomienda usar locator mejor porque: esperan los datos automaticamente, son mas robustos,
    // son mas consistentes y permiten chaining y assertions directas
    this.usernameInput = page.locator("#user-name");
    this.passwordInput = page.locator("#password");
    this.loginButton = page.locator("#login-button");
  }

  async login(user, pass) {
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }
}
