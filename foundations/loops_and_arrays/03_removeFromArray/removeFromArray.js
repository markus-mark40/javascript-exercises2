const removeFromArray = function(arr, a, ...otherArg) {
    for (i = 0 ; i < arr.length ; i++){
        if (arr[i]===a){
            arr.splice(i, 1);
            i--;
        }
    }
    for (i = 0; i < arr.length ; i++){
            for (j = 0; j < otherArg.length ; j++){
                if (arr[i] === otherArg[j]){
                    arr.splice(i, 1);
                    i--;
                }
            }
        }
    return arr;
};

removeFromArray([1, 2, 3, 4], 3); // should remove 3 and return [1,2,4]
// Do not edit below this line
module.exports = removeFromArray;
