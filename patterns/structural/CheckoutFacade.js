// Mock subsystems
const InventoryService = {
  checkStock(product) {
    console.log(`[Inventory] Checking stock for "${product.name}"...`);
    console.log(`[Inventory] "${product.name}" is in stock.`);
    return true;
  }
};

const PaymentService = {
  processPayment(amount) {
    console.log(`[Payment] Processing payment of $${amount}...`);
    console.log(`[Payment] Payment approved.`);
    return true;
  }
};

const ShippingService = {
  scheduleShipment(product) {
    console.log(`[Shipping] Scheduling shipment for "${product.name}"...`);
    console.log(`[Shipping] Shipment scheduled. Estimated delivery: 3-5 days.`);
  }
};

class CheckoutFacade {
  placeOrder(product) {
    console.log(`\n--- Starting Checkout for "${product.name}" ---`);
    const inStock = InventoryService.checkStock(product);
    if (!inStock) {
      console.log('Order failed: out of stock.');
      return;
    }
    const paid = PaymentService.processPayment(product.price);
    if (!paid) {
      console.log('Order failed: payment declined.');
      return;
    }
    ShippingService.scheduleShipment(product);
    console.log(`--- Order Complete! ---\n`);
  }
}

module.exports = CheckoutFacade;