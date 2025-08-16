// const maxSubArray = function(nums) {
//     let maxSum = -Infinity;
//
//     for(let i = 0; i < nums.length; i ++){
//         let sum = 0;
//         for(let j = i; j < nums.length; j ++){
//             sum += nums[j];
//             maxSum = Math.max(sum, maxSum);
//         }
//     }
//
//     return maxSum;
// };

// const maxSubArray = function(nums) {
//     let maxSum = -Infinity, sum = 0;
//
//     for(const num of nums){
//         sum = Math.max(sum + num, num);
//         maxSum = Math.max(maxSum, sum);
//     }
//
//     return maxSum;
// };
//
// console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]))
//

const maxSubArray = function(nums) {
    let max = Number.MIN_VALUE;
    let sum = 0;
    for(let i = 0 ; i < nums.length; i++){
        sum += nums[i];
        max = Math.max(max, sum);

        if(sum < max){
            sum = 0;
        }
    }

    return max;
};

console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]))

