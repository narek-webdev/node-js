const OrderQueue = require("./order-queue");
const attachLogger = require("./file-logger");

const queue = new OrderQueue();

attachLogger(queue);

let revenue = 0;

queue.on("added", (order, queueSize) => {
  console.log(`Added #${order.id} (${order.item}). Queue size: ${queueSize}`);
});

queue.on("processed", (order) => {
  revenue += order.amount;
  console.log(`Processed #${order.id}: ${order.amount} AMD`);
});

queue.on("error", (err) => {
  console.log(`Failed: ${err.message}`);
});

queue.once("empty", () => {
  console.log(`All done. Revenue: ${revenue} AMD`);
});

queue.add({ id: 1, item: "coffee", amount: 1200 });
queue.add({ id: 2, item: "cake", amount: 2500 });

queue.add({ id: 3, item: "broken", amount: 0 });
queue.add({ id: 4, item: "tea", amount: 900 });

console.log("Start processing...");

queue.processAll();

console.log("processAll() called");
