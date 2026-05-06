const CartServiceSingleton = require('./patterns/creational/CartService');
const { ProductFactory } = require('./patterns/creational/ProductFactory');
const { GiftWrapDecorator, ExtendedWarrantyDecorator } = require('./patterns/structural/ProductDecorator');
const CheckoutFacade = require('./patterns/structural/CheckoutFacade');
const { FlatRateStrategy, WeightBasedStrategy, ShippingCalculator } = require('./patterns/behavioral/ShippingStrategy');
const { AddToCartCommand } = require('./patterns/behavioral/Command');
const { OrderTracker, EmailNotifier, DashboardNotifier } = require('./patterns/behavioral/Observer');

// ── Part 2A: Singleton ────────────────────────────────
console.log('=== Part 2A: Singleton ===');
const cart1 = CartServiceSingleton.getInstance();
const cart2 = CartServiceSingleton.getInstance();
console.log('cart1 === cart2:', cart1 === cart2); // true

// ── Part 2B: Factory ─────────────────────────────────
console.log('\n=== Part 2B: Factory ===');
const book = ProductFactory.createProduct('book', { name: 'Clean Code', price: 35, author: 'Robert Martin' });
const phone = ProductFactory.createProduct('electronic', { name: 'Galaxy S24', price: 999, brand: 'Samsung' });
console.log(book.getDetails());
console.log(phone.getDetails());

// ── Part 3A: Decorator ────────────────────────────────
console.log('\n=== Part 3A: Decorator ===');
let decoratedBook = new GiftWrapDecorator(book);
decoratedBook = new ExtendedWarrantyDecorator(decoratedBook);
console.log(decoratedBook.getDetails());
console.log('Final price: $' + decoratedBook.price);

// ── Part 3B: Facade ───────────────────────────────────
console.log('\n=== Part 3B: Facade ===');
const checkout = new CheckoutFacade();
checkout.placeOrder(phone);

// ── Part 4A: Strategy ─────────────────────────────────
console.log('=== Part 4A: Strategy ===');
const pkg = { weight: 4 };
const calculator = new ShippingCalculator(new FlatRateStrategy());
calculator.calculate(pkg);
calculator.setStrategy(new WeightBasedStrategy());
calculator.calculate(pkg);

// ── Part 4B: Command ──────────────────────────────────
console.log('\n=== Part 4B: Command ===');
const cart = CartServiceSingleton.getInstance();
const addCmd = new AddToCartCommand(cart, book);
addCmd.execute();
console.log('Cart items:', cart.getItems().map(i => i.name));
addCmd.undo();
console.log('Cart items after undo:', cart.getItems().map(i => i.name));
addCmd.execute();
console.log('Cart items after re-execute:', cart.getItems().map(i => i.name));

// ── Part 4C: Observer ─────────────────────────────────
console.log('\n=== Part 4C: Observer ===');
const tracker = new OrderTracker();
const emailNotifier = new EmailNotifier();
const dashNotifier = new DashboardNotifier();
tracker.addObserver(emailNotifier);
tracker.addObserver(dashNotifier);
tracker.updateStatus('Processing');
tracker.updateStatus('Shipped');