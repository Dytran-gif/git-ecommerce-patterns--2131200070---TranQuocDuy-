//cartService.js
// TODO: Implement the Singleton pattern.
// 1. Create a variable `instance` to hold the single instance of the class.
// 2. In the constructor, check if `instance` already exists.
// 3. If it exists, return `instance`.
// 4. If it does not exist, initialize the class properties (like `this.products`)
//    and assign the new instance to `instance`.
// 5. Export the class.

class CartService {
  constructor() {
    this.items = [];
  }

  addItem(product) {
    this.items.push(product);
    console.log(`Added "${product.name}" to cart.`);
  }

  removeItem(productName) {
    this.items = this.items.filter(p => p.name !== productName);
    console.log(`Removed "${productName}" from cart.`);
  }

  getItems() {
    return this.items;
  }
}

// Singleton: giữ instance duy nhất trong module-level variable
let instance = null;

class CartServiceSingleton {
  constructor() {
    if (instance) return instance;
    instance = new CartService();
    return instance;
  }

  static getInstance() {
    if (!instance) instance = new CartService();
    return instance;
  }
}

module.exports = CartServiceSingleton;