const { log } = require("./utils/logger");

function printReport(scores) {
  log(`Report for ${scores.length} scores`);
}

module.exports = {
  printReport,
};
