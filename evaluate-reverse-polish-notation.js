/**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function(tokens) {
    const stack = tokens.reverse();

    while(stack.length > 1){
        const operand1 = +stack.pop();
        const operand2 = +stack.pop();
        const operator = stack.pop();
        let result;

        switch (operator){
            case '+':
                result = operand1 + operand2;
                break

            case '-':
                result = operand1 - operand2;
                break

            case '/':
                result = Math.floor(operand1 / operand2);
                break

            case '*':
                result = operand1 * operand2;
                break
        }

        stack.push(result);
    }

    return stack[0];
};

console.log(evalRPN(["4","13","5","/","+"]))