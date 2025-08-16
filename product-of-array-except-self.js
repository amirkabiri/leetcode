/*
 * Time Complexity: O(3n)
 * Space Complexity: O(2n)
 */
// var productExceptSelf = function(nums) {
//     const firstProduct = [];
//     const lastProduct = Array.from({ length: nums.length }, () => 1);
//
//     for(let i = 0; i < nums.length; i ++){
//         const prev = firstProduct[i - 1] === undefined ? 1 : (firstProduct[i - 1]);
//         firstProduct[i] = prev * nums[i];
//     }
//     for(let i = nums.length - 1; i > -1; i --){
//         const prev = lastProduct[i + 1] === undefined ? 1 : (lastProduct[i + 1]);
//         lastProduct[i] = prev * nums[i];
//     }
//
//     return nums.map((num, index) => {
//         const f = firstProduct[index - 1] === undefined ? 1 : firstProduct[index - 1];
//         const l = lastProduct[index + 1] === undefined ? 1 : lastProduct[index + 1];
//
//         return f * l;
//     })
// };

/*
 * Time Complexity: O(2n)
 * Space Complexity: O(1)
 */
var productExceptSelf = function (nums) {
    let product = 1;
    const res = nums.map((num) => {
        product *= num;
        return product;
    });

    product = 1;
    for(let i = nums.length - 1; i > -1; i --){
        res[i] = (res[i - 1] === undefined ? 1 : res[i - 1]) * product;
        product = product * nums[i];
    }

    return res;
};

console.log(productExceptSelf([1, 2, 3, 4])); // [24,12,8,6]
console.log(productExceptSelf([-1, 1, 0, -3, 3])); // [0,0,9,0,0]

