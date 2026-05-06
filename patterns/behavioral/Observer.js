class OrderTracker {
  constructor() {
    this.observers = [];
    this.status = null;
  }
  addObserver(observer) {
    this.observers.push(observer);
  }
  removeObserver(observer) {
    this.observers = this.observers.filter(o => o !== observer);
  }
  notifyObservers() {
    this.observers.forEach(o => o.update(this.status));
  }
  updateStatus(newStatus) {
    this.status = newStatus;
    console.log(`[OrderTracker] Status updated to: "${newStatus}"`);
    this.notifyObservers();
  }
}

class EmailNotifier {
  update(status) {
    console.log(`[EmailNotifier] Sending email — Order status: "${status}"`);
  }
}

class DashboardNotifier {
  update(status) {
    console.log(`[DashboardNotifier] Updating dashboard — Order status: "${status}"`);
  }
}

module.exports = { OrderTracker, EmailNotifier, DashboardNotifier };