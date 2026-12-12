const removeFromArray = function(arr, ...values) {
    function isNotAValue(num) {
        for (const value of values) {
            if (num === value) {
                return false;
            }
        }
        return true;
    }
    
    return arr.filter(isNotAValue);
};

// Do not edit below this line
module.exports = removeFromArray;
