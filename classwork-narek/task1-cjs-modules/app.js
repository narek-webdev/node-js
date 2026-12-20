const { add, subtract, average, log, getCount } = require("./utils");
const { printReport } = require("./report");

const logger1 = require("./utils/logger");
const logger2 = require("./utils/logger");

const data = require("./config.json");

log(`${data.appName} ${data.version} started`);
log(`add(2, 3) = ${add(2, 3)}`);
log(`subtract(10, 4) = ${subtract(10, 4)}`);
log(`average([80, 90, 100]) = ${average([80, 90, 100])}`);

printReport([80, 90, 100]);

console.log(`Same logger object: ${logger1 === logger2}`);

getCount();

/*

1) Why is "logger.js loaded" printed only once, although two files require the logger?
Because when the module requires first time, node js caches it and when we call it the second time,
it gets it from cache.

2) Why is the total 5 and not 4?
Because printReport() in report.js also calls log(). 
Both modules use the same cached logger and share the same counter.

3) What would break if logger.js used exports = { log, getCount }?
After it when we require the looger.js we will get the empty object, because
we import the module.exports and it will be an empty object.

*/
