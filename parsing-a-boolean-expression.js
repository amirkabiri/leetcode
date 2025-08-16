const OPERATORS = { '!': true, '|': true, '&': true };
const VALUES = { 't': true, 'f': true };
const PAR = { '(': true, ')': true };

class StackFrame{
    constructor(operator) {
        this.operator = operator;
        this.children = [];
    }
    push(item){
        this.children.push(item);
    }
}

function tokenizer(expression) {
    const tokens = [];

    for(const char of expression){
        if(OPERATORS[char] || VALUES[char] || PAR[char]){
            tokens.push(char);
        }
    }

    return tokens;
}

function parser(tokens){
    const stack = [];
    const getLatestFrame = () => stack[stack.length - 1];

    for (const token of tokens){
        if(OPERATORS[token]){
            stack.push(new StackFrame(token));
        }else if(VALUES[token]){
            getLatestFrame().push(token);
        }else if(token === ')' && stack.length > 1){
            const frame = stack.pop();
            getLatestFrame().push(frame);
        }
    }

    return stack[0];
}

function runner(frame){
    if(frame === 'f') return false;
    else if(frame === 't') return true;

    let res;
    let children = frame.children.map(child => runner(child));

    switch (frame.operator){
        case '!':
            res = !children[0];
            break;

        case '|':
            res = children.reduce((acc, child) => acc || child, false);
            break;

        case '&':
            res = children.reduce((acc, child) => acc && child, true);
            break;
    }

    return res;
}

/**
 * @param {string} expression
 * @return {boolean}
 */
var parseBoolExpr = (expression) => {
    const tokens = tokenizer(expression);
    const ast = parser(tokens);
    return runner(ast);
}

console.clear();
console.log(parseBoolExpr("!(f)")) // true
console.log(parseBoolExpr("|(f,t)")) // true
console.log(parseBoolExpr("&(t,f)")) // false
console.log(parseBoolExpr("|(&(t,f,t),!(t))")) // false
console.log(parseBoolExpr("|(&(t,f,t),t)")) // true
