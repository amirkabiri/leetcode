const isHappy = function(n) {
    const seen = {};
    const calc = n => n.toString().split('').reduce((acc, digit) => digit ** 2 + acc, 0)

    while(n !== 1 && !seen[n]){
        seen[n] = true;

        n = calc(n);
    }

    return n === 1;
};

console.log(isHappy(19)) // is
console.log(isHappy(2)) // is not