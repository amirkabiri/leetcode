/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    const profits = [];
    let s = 0, e = 1;

    while(e < prices.length){
        if(prices[e] < prices[s]){
            s = e;
            e ++;
            continue;
        }

        if(prices[e + 1] > prices[e]){
            e ++;
        }else{
            // const profit = prices[e] - prices[s];
            profits.push([prices[s], prices[e]]);

            s = e + 1;
            e = s + 1;
        }
    }

    const computeMaxProfit = (profits) => {
        let s = 0, e = 1;

        while(e < profits.length){
            if()
        }
    }

    let result = 0;
    for(let i = 0; i < profits.length; i++){
        const firstPart = computeMaxProfit(profits.slice(0, i));
        const secondPart = computeMaxProfit(profits.slice(i));

        console.log(profits.slice(0, i), '=', firstPart, '---------', profits.slice(i), '=', secondPart)

        result = Math.max(result, firstPart + secondPart);
    }
    return result;
};

console.clear();
// console.log(maxProfit([3,3,5,0,0,3,1,4])) // 6
// console.log(maxProfit([1,2,3,4,5])) // 4
// console.log(maxProfit([7,6,4,3,1])) // 0
// console.log(maxProfit([1,2,4,2,5,7,2,4,9,0])) // 13
console.log(maxProfit([14,9,10,12,4,8,1,16])) // 19


