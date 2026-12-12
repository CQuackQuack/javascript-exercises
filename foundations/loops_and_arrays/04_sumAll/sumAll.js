const sumAll = function (a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0) {
    return "ERROR";
  }

  let total = 0;
  if (a < b) {
    for (let i = a; i < b + 1; i++) {
      total += i;
    }
  } else {
    for (let i = b; i < a + 1; i++) {
      total += i;
    }
  }

  return total;
};

// Do not edit below this line
module.exports = sumAll;
