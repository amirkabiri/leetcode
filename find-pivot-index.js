/**
 * @param {number[]} nums
 * @return {number}
 */
var pivotIndex = function(nums){
    let acc = 0;
    const p = nums.map(n => {
        acc += n;
        return acc;
    });

    for(let i = 0; i < nums.length; i ++){
        const preSum = p[i] - nums[i];
        const postSum = p[p.length - 1] - p[i];

        if(preSum === postSum){
            return i;
        }
    }

    return -1;
}

console.clear();
console.log(pivotIndex([1,7,3,6,5,6])) // 3
console.log(pivotIndex([1,2,3])) // -1
console.log(pivotIndex([2,1,-1])) // 0
console.log(pivotIndex([-1,-1,-1,-1,-1,0])) // 2