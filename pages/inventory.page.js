export class InventoryPage {
  constructor(page) {
    this.page = page;
    // Selectores
    this.inventoryContainer = page.locator(".inventory_list");
    this.productsItems = page.locator(".inventory_item");
    this.cartBadge = page.locator(".shopping_cart_badge");
    // Usamos data-test siempre que sea posible (es mejor práctica)
    this.btnAddToCartBackpack = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]',
    );
  }

  /**
   * Agrega el primer producto disponible al carrito
   */
  async addFirstProduct() {
    // Coge la lista de todos los productos y selecciona solo el primero.
    await this.productsItems.first().locator("button").click();
  }

  /**
   * Agrega un producto específico por su nombre
   * @param {string} productName - Nombre exacto del producto
   */
  async addProductByName(productName) {
    // filter({ hasText: productName }): Esta es una joya de Playwright. Busca entre todos los productos
    // aquel que contenga el texto que tú le pases
    const product = this.productsItems.filter({ hasText: productName });
    await product.locator("button").click();
  }

  /**
   * Obtiene el número de productos en el carrito
   */
  async getCartCount() {
    const count = await this.cartBadge.innerText();
    return count;
  }
}
