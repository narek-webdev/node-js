const EventEmmiter = require("node:events");

class OrderQueue extends EventEmmiter {
  #orders = [];

  add(order) {
    this.#orders.push(order);
    this.emit("added", order, this.#orders.length);
  }

  async processAll() {
    while (this.#orders.length) {
      const proccessedOrder = this.#orders.shift();
      await new Promise((resolve) => setTimeout(resolve, 300));

      if (proccessedOrder.amount <= 0) {
        this.emit(
          "error",
          new Error(`Order #${proccessedOrder.id}: amount must be positive`),
        );
        continue;
      }

      this.emit("processed", proccessedOrder);
    }

    this.emit("empty");
  }
}

module.exports = OrderQueue;
