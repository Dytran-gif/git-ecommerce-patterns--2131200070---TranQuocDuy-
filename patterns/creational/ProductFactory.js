class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
    this.type = 'Generic';
  }
  getDetails() {
    return `[${this.type}] ${this.name} - $${this.price}`;
  }
}

class Book extends Product {
  constructor(name, price, author) {
    super(name, price);
    this.type = 'Book';
    this.author = author;
  }
  getDetails() {
    return `[Book] "${this.name}" by ${this.author} - $${this.price}`;
  }
}

class Electronic extends Product {
  constructor(name, price, brand) {
    super(name, price);
    this.type = 'Electronic';
    this.brand = brand;
  }
  getDetails() {
    return `[Electronic] ${this.brand} ${this.name} - $${this.price}`;
  }
}

class ProductFactory {
  static createProduct(type, options) {
    switch (type.toLowerCase()) {
      case 'book':
        return new Book(options.name, options.price, options.author || 'Unknown');
      case 'electronic':
        return new Electronic(options.name, options.price, options.brand || 'Generic');
      default:
        return new Product(options.name, options.price);
    }
  }
}

module.exports = { ProductFactory, Product, Book, Electronic };