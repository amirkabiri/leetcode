function isValid(s){
    const mapper = {
        '(': ')',
        '{': '}',
        '[': ']',
    };
    const stack = [];

    for(const chr of s){
        if(chr in mapper){
            stack.push(mapper[chr]);
            continue;
        }
        if(chr === stack[stack.length - 1]){
            stack.pop();
            continue;
        }

        return false;
    }

    return stack.length === 0;
}

console.log(isValid('(([]{}))[]{}'))