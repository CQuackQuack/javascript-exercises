const findTheOldest = function (people) {
  let oldestPerson = {
    yearOfBirth: 0,
    yearOfDeath: 0,
  };

  calcAge = (person) => {
    if (!("yearOfDeath" in person)) {
        return new Date().getFullYear() - person.yearOfBirth;
    } else {
        return person.yearOfDeath - person.yearOfBirth;
    }
  }

  for (const person of people) {
    if (calcAge(person) > calcAge(oldestPerson)) {
        oldestPerson = person;
    }
  }
  return oldestPerson;
};

// Do not edit below this line
module.exports = findTheOldest;
