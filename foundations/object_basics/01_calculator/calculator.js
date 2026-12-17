const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const sum = function (numbers) {
  if (numbers.length === 0) {
    return 0;
  } else {
    return numbers.reduce((total, currentNum) => total + currentNum);
  }
};

const multiply = function (numbers) {
  return numbers.reduce((product, currentNum) => product * currentNum);
};

const power = function (base, exponent) {
  let output = 1;
  for (let i = 0; i < exponent; i++) {
    output *= base;
  }
  return output;
};

const factorial = function (number) {
  let output = 1;
  for (let i = 1; i < number + 1; i++) {
    output *= i;
  }
  return output;
};

const calculator = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial,
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial,
};
