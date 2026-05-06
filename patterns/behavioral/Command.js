class AddToCartCommand {
  constructor(cartService, product) {
    this.cartService = cartService;
    this.product = product;
  }
  execute() {
    this.cartService.addItem(this.product);
    console.log(`[Command] Executed: Add "${this.product.name}" to cart.`);
  }
  undo() {
    this.cartService.removeItem(this.product.name);
    console.log(`[Command] Undone: Removed "${this.product.name}" from cart.`);
  }
}

module.exports = { AddToCartCommand };