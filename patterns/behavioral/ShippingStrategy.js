class FlatRateStrategy {
  calculate(packageDetails) {
    const flatRate = 9.99;
    console.log(`[FlatRate] Flat rate shipping: $${flatRate}`);
    return flatRate;
  }
}

class WeightBasedStrategy {
  calculate(packageDetails) {
    const ratePerKg = 3.5;
    const cost = packageDetails.weight * ratePerKg;
    console.log(`[WeightBased] ${packageDetails.weight}kg x $${ratePerKg}/kg = $${cost.toFixed(2)}`);
    return cost;
  }
}

class ShippingCalculator {
  constructor(strategy) {
    this.strategy = strategy;
  }
  setStrategy(strategy) {
    this.strategy = strategy;
  }
  calculate(packageDetails) {
    return this.strategy.calculate(packageDetails);
  }
}

module.exports = { FlatRateStrategy, WeightBasedStrategy, ShippingCalculator };