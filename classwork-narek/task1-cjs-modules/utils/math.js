function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function average(numbers) {
  if (!numbers.length) return 0;

  let avg = 0;

  for (let i = 0; i < numbers.length; ++i) {
    avg += numbers[i];
  }

  return avg / numbers.length;
}

module.exports = {
  add,
  subtract,
  average,
};
