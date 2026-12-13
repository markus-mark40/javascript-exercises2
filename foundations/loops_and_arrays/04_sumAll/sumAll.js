const sumAll = function(a, b) {
    let sum = 0;

    if (a < 0 || b < 0 
        || typeof a !== "number" 
        || typeof b !== "number" 
        || Number.isNaN(a) 
        || Number.isNaN(b)
        || a % 1 !== 0
        || b % 1 !== 0){
        return 'ERROR';
    }

    if (a < b){
        for (let i = a; i <= b ; i++){
            sum = sum + i;
        }
    } else {
        for (let i = b; i <= a ; i++){
            sum = sum + i;
        }
    }
    return sum;
};
sumAll(1, 4); //  returns the sum of 1 + 2 + 3 + 4 whcich is 10

// Do not edit below this line
module.exports = sumAll;
