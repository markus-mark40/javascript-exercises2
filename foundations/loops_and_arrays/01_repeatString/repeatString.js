
const repeatString = function(string, num) {
    const output = []
    if (num < 0 || num == null) {
        return 'ERROR';
    } else {
        for (let i = 0; i < num ; i++ ){
        output.push(string);
    }
    return output.join('');
    }
};

repeatString('hey', 3);



// Do not edit below this line
module.exports = repeatString;
