// dummy solution
// const maxProfit = function(prices) {
//     let maxProfit = 0;
//
//     for(let i = 0; i < prices.length; i ++){
//         for(let j = i + 1; j < prices.length; j ++){
//             let profit = prices[j] - prices[i];
//
//             maxProfit = Math.max(maxProfit, profit);
//         }
//     }
//
//     return maxProfit;
// };

// better solution O(n)
// const maxProfit = function(prices) {
//     let maxProfit = -Infinity, profit = 0;
//
//     for(let i = 0; i < prices.length - 1; i ++){
//         profit = Math.max(profit + prices[i + 1] - prices[i], 0);
//
//         maxProfit = Math.max(maxProfit, profit);
//     }
//
//     return Math.max(maxProfit, 0);
// };

// sliding approach O(n)
const maxProfit = function(prices) {
    let max = -Infinity;
    let s = 0, e = 0;

    while(e < prices.length){
        if(prices[e] < prices[s]){
            s ++;
            e = s + 1;
            continue;
        }

        const profit = prices[e] - prices[s];
        max = Math.max(profit, max);
        e ++;
    }

    return max;
};

console.log(maxProfit([7,1,5,3,6,4])) // 5

















