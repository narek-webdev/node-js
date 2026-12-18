const c1 = require("./counter");
const c2 = require("./counter");

c1.increment();
c1.increment();

console.log(c2.increment());

console.log(c1 === c2);

delete require.cache[require.resolve("./counter")];
const c3 = require("./counter");
console.log(c3.increment());

console.log(c3.increment());
