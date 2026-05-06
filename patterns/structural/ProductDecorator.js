// Base wrapper (component interface)
class ProductDecorator {
  constructor(product) {
    this.product = product;
  }
  get name() { return this.product.name; }
  get price() { return this.product.price; }
  getDetails() { return this.product.getDetails(); }
}

class GiftWrapDecorator extends ProductDecorator {
  constructor(product) {
    super(product);
    this._extraCost = 5;
    this._description = 'Gift Wrapped';
  }
  get price() { return this.product.price + this._extraCost; }
  getDetails() {
    return `${this.product.getDetails()} + ${this._description} (+$${this._extraCost})`;
  }
}

class ExtendedWarrantyDecorator extends ProductDecorator {
  constructor(product) {
    super(product);
    this._extraCost = 15;
    this._description = 'Extended Warranty';
  }
  get price() { return this.product.price + this._extraCost; }
  getDetails() {
    return `${this.product.getDetails()} + ${this._description} (+$${this._extraCost})`;
  }
}

module.exports = { GiftWrapDecorator, ExtendedWarrantyDecorator };