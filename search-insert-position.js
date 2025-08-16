/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var searchInsert = function(nums, target) {
    let s = 0, e = nums.length - 1, mid;

    while(s <= e){
        mid = Math.floor((s + e) / 2);
        // console.log(s, e)
        if(nums[mid] > target){
            e = mid - 1;
        }else if(nums[mid] < target){
            s = mid + 1;
        }else if(nums[mid] === target){
            return mid;
        }
    }

    let i;
    for(i = s - 1; i < nums.length + 1; i ++){
        if(target < nums[i]){
            return i;
        }
    }
    return i - 1;
};



console.clear();
console.log(searchInsert([1], 1)) // 0
console.log(searchInsert([1,3,5,6], 5)) // 2
console.log(searchInsert([1,3,5,6], 2)) // 1
console.log(searchInsert([1,3,5,6], 7)) // 4