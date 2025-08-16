const tokenizer = (formula) => {
    formula += " ";

    const tokens = [];
    let i = 0;
    while(i < formula.length){
        if(/[0-9]/.test(formula[i])){
            let j = i + 1;
            for(; /[0-9]/.test(formula[j]); j ++){}
            tokens.push(+formula.slice(i, j));
            i = j;
            continue;
        }
        else if([')', '('].includes(formula[i])){
            tokens.push(formula[i]);
        }
        else if(/[A-Z]/.test(formula[i])){
            let j = i + 1;
            for(; /[a-z]/.test(formula[j]); j ++){}
            tokens.push(formula.slice(i, j));
            i = j;
            continue;
        }

        i ++;
    }

    return tokens;
}

const parser = (tokens) => {
    const stack = [{ type: 'expression', children: [], count: 1 }];
    let i = 0;

    while(i < tokens.length){
        const token = tokens[i];

        if(token === '('){
            stack.push({ type: 'expression', children: [], count: 1 });
        }
        else if(token === ')'){
            const expression = stack.pop();
            stack[stack.length - 1].children.push(expression);

            if(typeof tokens[i + 1] === 'number'){
                const children = stack[stack.length - 1].children;
                children[children.length - 1].count = tokens[i + 1];
                i += 2;
                continue;
            }
        }
        else if(typeof token === 'number'){

        }
        else if(typeof token === 'string'){
            stack[stack.length - 1].children.push({ type: 'atom', name: token, count: 1 });

            if(typeof tokens[i + 1] === 'number'){
                const children = stack[stack.length - 1].children;
                children[children.length - 1].count = tokens[i + 1];
                i += 2;
                continue;
            }
        }

        i ++;
    }

    return stack[0];
};

const runner = (node) => {
    let result = {};

    if(node.type === 'atom'){
        result[node.name] = (result[node.name] || 0) + node.count;
    }
    else if(node.type === 'expression'){
        for(const child of node.children){
            child.count *= node.count;

            const subResult = runner(child);
            for(const key in subResult){
                result[key] = (result[key] || 0) + subResult[key];
            }
        }
    }

    return result;
};

/**
 * @param {string} formula
 * @return {string}
 */
const countOfAtoms = function(formula) {
    const tokens = tokenizer(formula);
    let ast = parser(tokens);
    const atoms = Object.entries(runner(ast)).sort((a, b) => a[0] > b[0] ? 1 : -1);
    return atoms.map(([ name, count ]) => `${ name }${ count > 1 ? count : '' }`).join('');
};

console.clear();
console.log(countOfAtoms("H2O") === 'H2O') // H2O
console.log(countOfAtoms("Mg(OH)2") === 'H2MgO2') // H2MgO2
console.log(countOfAtoms("K4(ON(SO3)2)2") === 'K4N2O14S4') // K4N2O14S4