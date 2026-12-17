const fibonacci = function (number) {
  if (!Number.isInteger(number) || number <= 0) {
    return "OOPS";
  } else {
    let fibonacciArray = [1, 1];
    for (let i = 0; i < number - 1; i++) {
        fibonacciArray.push(fibonacciArray[0] + fibonacciArray[1]);
        fibonacciArray.shift();
    }
    return fibonacciArray[0];
  }
};

// Do not edit below this line
module.exports = fibonacci;
