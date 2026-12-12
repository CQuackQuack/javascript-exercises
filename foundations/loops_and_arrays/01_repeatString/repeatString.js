const repeatString = function(string, numRepeats) {
    if (numRepeats < 0) {
        return "ERROR";
    } else {
        let output = ""
        for(let i = 0; i < numRepeats; i++) {
            output += string;
        }
        return output;
    }
};

// Do not edit below this line
module.exports = repeatString;
