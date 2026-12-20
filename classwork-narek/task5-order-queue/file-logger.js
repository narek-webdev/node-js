const { appendFile } = require("node:fs/promises");
const path = require("node:path");

const logPath = path.join(__dirname, "orders.log");

function attachLogger(queue) {
  queue.on("added", async (order) => {
    const date = new Date().toISOString();
    const logMessage = `${date} ADDED #${order.id} ${order.item}`;
    await appendFile(logPath, logMessage + "\n", "utf-8");
  });

  queue.on("processed", async (order) => {
    const date = new Date().toISOString();
    const logMessage = `${date} DONE #${order.id} ${order.amount} AMD`;
    await appendFile(logPath, logMessage + "\n", "utf-8");
  });

  queue.on("error", async (err) => {
    const date = new Date().toISOString();
    const logMessage = `${date} ERROR ${err.message}`;
    await appendFile(logPath, logMessage + "\n", "utf-8");
  });
}

module.exports = attachLogger;
