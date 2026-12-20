async function task() {
  console.log("A");
  await null;
  console.log("B");
}

console.log("C");

task();

console.log("D");

/*
Puzzle 2: an async function is "asynchronous", so why is A printed before D?

Order - C, A, D, B

An async function executes synchronously until it reaches the first await. 
The continuation after await null is scheduled as a microtask, allowing D to be printed before B.
*/
