function twoSum(nums, target) {
    const table = {};

    for(let i = 0; i < nums.length; i ++){
        const num = nums[i];

        if(table[num] !== undefined){
            return [table[num], i]
        }

        table[target - num] = i;
    }

    return table
}


console.log(twoSum([2,7,11,15], 9))
