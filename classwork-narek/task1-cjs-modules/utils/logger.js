console.log("logger.js loaded");

let counter = 0;

function log(message) {
  console.log(`[log #${++counter}] ${message}`);
}

function getCount() {
  console.log(`Total log calls: ${counter}`);
}

exports.log = log;
exports.getCount = getCount;
