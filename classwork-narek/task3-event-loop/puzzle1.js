console.log("1");

setTimeout(() => {
  console.log("2");
  Promise.resolve().then(() => console.log("3"));
}, 0);

Promise.resolve().then(() => {
  console.log("4");
  setTimeout(() => console.log("5"), 0);
});

console.log("6");

/*
Puzzle 1: write the order and explain why 4 comes before 2, and why 3 comes before 5.

Order - 1, 6, 4, 2, 3, 5

4 comes before 2 becaue the promise callback goes to microtask queue, and it has a higher priority than timers queue.

3 comes before 5 because of the same reason
*/
