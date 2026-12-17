const palindromes = function (string) {
    string = string.toLowerCase().replace(/[\s,.!]/g, "")
    let reversedString = "";
    for (let i = string.length - 1; i >= 0; i--) {
        reversedString += string[i];
    }
    return reversedString == string;
};

// Do not edit below this line
module.exports = palindromes;
