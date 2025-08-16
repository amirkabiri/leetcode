/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let cumulativeProfit = 0;
    let s = 0, e = 1;

    while(e < prices.length){
        if(prices[e] < prices[s]){
            s = e;
            e = s + 1;
            continue;
        }

        if(prices[e + 1] > prices[e]){
            e ++;
        }else{
            const profit = prices[e] - prices[s];
            cumulativeProfit += profit;
            s = e + 1;
            e = s + 1;
        }
    }

    return cumulativeProfit;
};


console.clear();
console.log(maxProfit([7,1,5,3,6,4])); // 7
console.log(maxProfit([1,2,3,4,5])); // 4
console.log(maxProfit([7,6,4,3,1])); // 0

